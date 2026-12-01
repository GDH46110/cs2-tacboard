using System.Text.Json;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers.Api;

[ApiController]
[Route("api/[controller]")]
public class LineupsController : ControllerBase
{
    private static readonly Regex SafeIdRegex = new("^[a-zA-Z0-9_-]{3,64}$", RegexOptions.Compiled);
    private static readonly HashSet<string> ValidSlots = new(StringComparer.OrdinalIgnoreCase) { "pos", "aim", "res" };
    private static readonly SemaphoreSlim StoreLock = new(1, 1);
    private static readonly JsonSerializerOptions JsonOpts = new()
    {
        WriteIndented = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };

    private readonly string _metaPath;
    private readonly string _imgDir;

    public LineupsController(IWebHostEnvironment env)
    {
        var dataDir = Path.Combine(env.ContentRootPath, "App_Data");
        Directory.CreateDirectory(dataDir);
        _metaPath = Path.Combine(dataDir, "lineup_custom.json");

        _imgDir = Path.Combine(env.WebRootPath, "images", "custom-lineups");
        Directory.CreateDirectory(_imgDir);
    }

    public sealed class CustomLineupOverride
    {
        public string? Pos { get; set; }
        public string? Aim { get; set; }
        public string? Res { get; set; }
    }

    public sealed class UploadImageRequest
    {
        public string Slot { get; set; } = "aim"; // pos | aim | res
        public string DataUrl { get; set; } = string.Empty;
    }

    private async Task<Dictionary<string, CustomLineupOverride>> ReadOverridesAsync()
    {
        if (!System.IO.File.Exists(_metaPath)) return new Dictionary<string, CustomLineupOverride>();
        var json = await System.IO.File.ReadAllTextAsync(_metaPath);
        if (string.IsNullOrWhiteSpace(json)) return new Dictionary<string, CustomLineupOverride>();
        return JsonSerializer.Deserialize<Dictionary<string, CustomLineupOverride>>(json, JsonOpts)
               ?? new Dictionary<string, CustomLineupOverride>();
    }

    private async Task WriteOverridesAsync(Dictionary<string, CustomLineupOverride> map)
    {
        await System.IO.File.WriteAllTextAsync(_metaPath, JsonSerializer.Serialize(map, JsonOpts));
    }

    [HttpGet("custom")]
    public async Task<IActionResult> GetCustomOverrides()
    {
        await StoreLock.WaitAsync();
        try
        {
            return Ok(await ReadOverridesAsync());
        }
        finally
        {
            StoreLock.Release();
        }
    }

    [HttpPost("custom/{lineupId}/image")]
    [RequestSizeLimit(12_000_000)]
    public async Task<IActionResult> UploadCustomImage(string lineupId, [FromBody] UploadImageRequest req)
    {
        if (!SafeIdRegex.IsMatch(lineupId) || !ValidSlots.Contains(req.Slot))
        {
            return BadRequest(new { message = "無效的點位 ID 或圖槽" });
        }

        if (string.IsNullOrWhiteSpace(req.DataUrl) || !req.DataUrl.StartsWith("data:image/", StringComparison.OrdinalIgnoreCase))
        {
            return BadRequest(new { message = "請提供有效的圖片資料" });
        }

        var commaIdx = req.DataUrl.IndexOf(',');
        if (commaIdx < 0) return BadRequest(new { message = "圖片格式錯誤" });

        var header = req.DataUrl[..commaIdx].ToLowerInvariant();
        var ext = header.Contains("jpeg") || header.Contains("jpg") ? "jpg"
            : header.Contains("webp") ? "webp" : "png";

        byte[] bytes;
        try
        {
            bytes = Convert.FromBase64String(req.DataUrl[(commaIdx + 1)..]);
        }
        catch
        {
            return BadRequest(new { message = "Base64 解析失敗" });
        }

        if (bytes.Length == 0 || bytes.Length > 10_000_000)
        {
            return BadRequest(new { message = "圖片大小需小於 10MB" });
        }

        var slot = req.Slot.ToLowerInvariant();
        var fileName = $"{lineupId}_{slot}.{ext}";
        var fullPath = Path.Combine(_imgDir, fileName);
        await System.IO.File.WriteAllBytesAsync(fullPath, bytes);
        var url = $"/images/custom-lineups/{fileName}?v={DateTimeOffset.UtcNow.ToUnixTimeSeconds()}";

        await StoreLock.WaitAsync();
        try
        {
            var map = await ReadOverridesAsync();
            if (!map.TryGetValue(lineupId, out var entry))
            {
                entry = new CustomLineupOverride();
                map[lineupId] = entry;
            }
            if (slot == "pos") entry.Pos = url;
            else if (slot == "aim") entry.Aim = url;
            else entry.Res = url;

            await WriteOverridesAsync(map);
            return Ok(new { lineupId, slot, url, entry });
        }
        finally
        {
            StoreLock.Release();
        }
    }
}
