using System.Text.Json;
using WebApplication1.Models;

namespace WebApplication1.Services;

public class TacticStore
{
    private readonly string _dataFilePath;
    private readonly SemaphoreSlim _lock = new(1, 1);
    private readonly JsonSerializerOptions _jsonOptions = new()
    {
        WriteIndented = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };

    public TacticStore(IWebHostEnvironment env)
    {
        var dataDir = Path.Combine(env.ContentRootPath, "App_Data");
        Directory.CreateDirectory(dataDir);
        _dataFilePath = Path.Combine(dataDir, "tactics.json");
        EnsureSeeded();
    }

    private void EnsureSeeded()
    {
        if (File.Exists(_dataFilePath))
        {
            return;
        }

        var seeds = CreateSeedTactics();
        var json = JsonSerializer.Serialize(seeds, _jsonOptions);
        File.WriteAllText(_dataFilePath, json);
    }

    private async Task<List<Tactic>> ReadAllInternalAsync()
    {
        if (!File.Exists(_dataFilePath))
        {
            return new List<Tactic>();
        }

        var json = await File.ReadAllTextAsync(_dataFilePath);
        if (string.IsNullOrWhiteSpace(json))
        {
            return new List<Tactic>();
        }

        return JsonSerializer.Deserialize<List<Tactic>>(json, _jsonOptions) ?? new List<Tactic>();
    }

    private async Task WriteAllInternalAsync(List<Tactic> tactics)
    {
        var json = JsonSerializer.Serialize(tactics, _jsonOptions);
        await File.WriteAllTextAsync(_dataFilePath, json);
    }

    public async Task<List<Tactic>> GetAllAsync(string? map = null, string? side = null, string? roundType = null, string? search = null)
    {
        await _lock.WaitAsync();
        try
        {
            var items = await ReadAllInternalAsync();
            IEnumerable<Tactic> query = items;

            if (!string.IsNullOrWhiteSpace(map) && !map.Equals("all", StringComparison.OrdinalIgnoreCase))
            {
                query = query.Where(t => t.MapId.Equals(map, StringComparison.OrdinalIgnoreCase));
            }
            if (!string.IsNullOrWhiteSpace(side) && !side.Equals("all", StringComparison.OrdinalIgnoreCase))
            {
                query = query.Where(t => t.Side.Equals(side, StringComparison.OrdinalIgnoreCase));
            }
            if (!string.IsNullOrWhiteSpace(roundType) && !roundType.Equals("all", StringComparison.OrdinalIgnoreCase))
            {
                query = query.Where(t => t.RoundType.Equals(roundType, StringComparison.OrdinalIgnoreCase));
            }
            if (!string.IsNullOrWhiteSpace(search))
            {
                query = query.Where(t =>
                    t.Title.Contains(search, StringComparison.OrdinalIgnoreCase) ||
                    t.Notes.Contains(search, StringComparison.OrdinalIgnoreCase) ||
                    t.Tags.Any(tag => tag.Contains(search, StringComparison.OrdinalIgnoreCase)));
            }

            return query.OrderByDescending(t => t.UpdatedAt).ToList();
        }
        finally
        {
            _lock.Release();
        }
    }

    public async Task<Tactic?> GetByIdAsync(string id)
    {
        await _lock.WaitAsync();
        try
        {
            var items = await ReadAllInternalAsync();
            return items.FirstOrDefault(t => t.Id.Equals(id, StringComparison.OrdinalIgnoreCase));
        }
        finally
        {
            _lock.Release();
        }
    }

    public async Task<Tactic> CreateAsync(Tactic tactic)
    {
        await _lock.WaitAsync();
        try
        {
            var items = await ReadAllInternalAsync();
            tactic.Id = string.IsNullOrWhiteSpace(tactic.Id) ? Guid.NewGuid().ToString("N")[..10] : tactic.Id;
            tactic.CreatedAt = DateTime.UtcNow;
            tactic.UpdatedAt = DateTime.UtcNow;
            items.Insert(0, tactic);
            await WriteAllInternalAsync(items);
            return tactic;
        }
        finally
        {
            _lock.Release();
        }
    }

    public async Task<Tactic?> UpdateAsync(string id, Tactic updated)
    {
        await _lock.WaitAsync();
        try
        {
            var items = await ReadAllInternalAsync();
            var idx = items.FindIndex(t => t.Id.Equals(id, StringComparison.OrdinalIgnoreCase));
            if (idx < 0) return null;

            updated.Id = items[idx].Id;
            updated.CreatedAt = items[idx].CreatedAt;
            updated.UpdatedAt = DateTime.UtcNow;
            items[idx] = updated;
            await WriteAllInternalAsync(items);
            return updated;
        }
        finally
        {
            _lock.Release();
        }
    }

    public async Task<Tactic?> DuplicateAsync(string id)
    {
        await _lock.WaitAsync();
        try
        {
            var items = await ReadAllInternalAsync();
            var src = items.FirstOrDefault(t => t.Id.Equals(id, StringComparison.OrdinalIgnoreCase));
            if (src is null) return null;

            var cloneJson = JsonSerializer.Serialize(src, _jsonOptions);
            var clone = JsonSerializer.Deserialize<Tactic>(cloneJson, _jsonOptions)!;
            clone.Id = Guid.NewGuid().ToString("N")[..10];
            clone.Title = $"{src.Title} (副本)";
            clone.CreatedAt = DateTime.UtcNow;
            clone.UpdatedAt = DateTime.UtcNow;

            items.Insert(0, clone);
            await WriteAllInternalAsync(items);
            return clone;
        }
        finally
        {
            _lock.Release();
        }
    }

    public async Task<bool> DeleteAsync(string id)
    {
        await _lock.WaitAsync();
        try
        {
            var items = await ReadAllInternalAsync();
            var removed = items.RemoveAll(t => t.Id.Equals(id, StringComparison.OrdinalIgnoreCase)) > 0;
            if (removed)
            {
                await WriteAllInternalAsync(items);
            }
            return removed;
        }
        finally
        {
            _lock.Release();
        }
    }

    public async Task<int> ImportAsync(List<Tactic> incoming)
    {
        await _lock.WaitAsync();
        try
        {
            var items = await ReadAllInternalAsync();
            var count = 0;
            foreach (var t in incoming)
            {
                t.Id = Guid.NewGuid().ToString("N")[..10];
                t.CreatedAt = DateTime.UtcNow;
                t.UpdatedAt = DateTime.UtcNow;
                items.Insert(0, t);
                count++;
            }
            await WriteAllInternalAsync(items);
            return count;
        }
        finally
        {
            _lock.Release();
        }
    }

    private static List<Tactic> CreateSeedTactics()
    {
        var now = DateTime.UtcNow;

        return new List<Tactic>
        {
            // 1. MIRAGE — aligned to official de_mirage_radar_psd.png
            new Tactic
            {
                Id = "mir-a-exec",
                Title = "Mirage A點經典三煙爆彈",
                MapId = "mirage",
                Side = "T",
                RoundType = "Full Buy",
                Site = "A",
                Tags = new() { "A爆彈", "三煙", "標準體系" },
                Notes = "【執行重點】\n1. 1:40 前先控下A1斜坡防CT前壓，5號在中路丟小黑屋干擾煙吸引回防。\n2. 0:55 準時投擲「售票亭/警家煙、跳台煙、VIP夾層煙」，落地前1秒由Support丟燈箱瞬爆閃。\n3. Entry 貼俄羅斯方塊(Tetris)直衝火箱清死點，A2隊友同步拉出補槍長箱。\n4. 下包選擇「火箱(Default/Triple)」，形成 A1 + A2 + 拱門三線交叉守包。",
                CreatedAt = now.AddHours(-6),
                UpdatedAt = now.AddMinutes(-15),
                Roster = new()
                {
                    new() { Slot = 1, Color = "#facc15", Name = "P1 (黃)", Role = "Entry", Weapon = "AK-47", Task = "A1第一身位搶出俄羅斯方塊，清三明治與火箱死點" },
                    new() { Slot = 2, Color = "#a855f7", Name = "P2 (紫)", Role = "Support", Weapon = "AK-47", Task = "丟售票亭警家煙 + 燈箱瞬爆閃，隨即第二身位補槍" },
                    new() { Slot = 3, Color = "#22c55e", Name = "P3 (綠)", Role = "IGL", Weapon = "AK-47", Task = "丟跳台煙 + 三明治火，帶包進點下Triple包" },
                    new() { Slot = 4, Color = "#38bdf8", Name = "P4 (藍)", Role = "AWPer", Weapon = "AWP", Task = "A2(Palace)同步拉槍線，架警家煙邊緣與CT回防" },
                    new() { Slot = 5, Color = "#f97316", Name = "P5 (橘)", Role = "Lurker", Weapon = "Galil AR", Task = "前期中路牽制，爆彈後從拱門(Connector)偷側身" }
                },
                Phases = new()
                {
                    new TacticPhase
                    {
                        Id = "m-p1",
                        Name = "1. 控A1與預設集結",
                        Clock = "1:40",
                        Description = "控制A1與A2二樓入口，5號中路給小黑屋壓力",
                        Players = new()
                        {
                            new() { Id = "mp1-1", Side = "T", Slot = 1, Color = "#facc15", Label = "1", X = 685, Y = 645, Angle = -175 },
                            new() { Id = "mp1-2", Side = "T", Slot = 2, Color = "#a855f7", Label = "2", X = 770, Y = 635, Angle = -155 },
                            new() { Id = "mp1-3", Side = "T", Slot = 3, Color = "#22c55e", Label = "3", X = 745, Y = 650, Angle = -160 },
                            new() { Id = "mp1-4", Side = "T", Slot = 4, Color = "#38bdf8", Label = "4", X = 740, Y = 765, Angle = 180 },
                            new() { Id = "mp1-5", Side = "T", Slot = 5, Color = "#f97316", Label = "5", X = 695, Y = 455, Angle = 175 },
                            new() { Id = "mp1-c1", Side = "CT", Slot = 1, Color = "#38bdf8", Label = "CT", X = 495, Y = 750, Angle = -10 },
                            new() { Id = "mp1-c2", Side = "CT", Slot = 2, Color = "#38bdf8", Label = "CT", X = 530, Y = 610, Angle = 30 }
                        },
                        Utilities = new()
                        {
                            new() { Id = "mu1-1", Type = "smoke", FromX = 825, FromY = 395, ToX = 435, ToY = 445, Color = "#f97316", Label = "小黑屋煙" }
                        },
                        Drawings = new()
                        {
                            new() { Id = "md1-1", Type = "arrow", Color = "#facc15", Width = 3, Points = new() { new() { X = 685, Y = 645 }, new() { X = 605, Y = 645 } } },
                            new() { Id = "md1-2", Type = "arrow", Color = "#38bdf8", Width = 3, Points = new() { new() { X = 740, Y = 765 }, new() { X = 645, Y = 755 } } }
                        }
                    },
                    new TacticPhase
                    {
                        Id = "m-p2",
                        Name = "2. 三煙封鎖與清三明治",
                        Clock = "0:55",
                        Description = "同步投擲警家煙、跳台煙、VIP夾層煙，配合三明治火與燈箱閃",
                        Players = new()
                        {
                            new() { Id = "mp1-1", Side = "T", Slot = 1, Color = "#facc15", Label = "1", X = 620, Y = 645, Angle = 165 },
                            new() { Id = "mp1-2", Side = "T", Slot = 2, Color = "#a855f7", Label = "2", X = 755, Y = 625, Angle = -145 },
                            new() { Id = "mp1-3", Side = "T", Slot = 3, Color = "#22c55e", Label = "3", X = 740, Y = 665, Angle = -155 },
                            new() { Id = "mp1-4", Side = "T", Slot = 4, Color = "#38bdf8", Label = "4", X = 655, Y = 760, Angle = -170 },
                            new() { Id = "mp1-5", Side = "T", Slot = 5, Color = "#f97316", Label = "5", X = 545, Y = 468, Angle = 115 },
                            new() { Id = "mp1-c1", Side = "CT", Slot = 1, Color = "#38bdf8", Label = "CT", X = 435, Y = 780, Angle = -15 },
                            new() { Id = "mp1-c2", Side = "CT", Slot = 2, Color = "#38bdf8", Label = "CT", X = 485, Y = 605, Angle = 45 }
                        },
                        Utilities = new()
                        {
                            new() { Id = "mu2-1", Type = "smoke", FromX = 755, FromY = 625, ToX = 395, ToY = 775, Color = "#a855f7", Label = "警家煙 (CT)" },
                            new() { Id = "mu2-2", Type = "smoke", FromX = 740, FromY = 665, ToX = 535, ToY = 620, Color = "#22c55e", Label = "跳台煙 (Stairs)" },
                            new() { Id = "mu2-3", Type = "smoke", FromX = 765, FromY = 650, ToX = 485, ToY = 620, Color = "#facc15", Label = "夾層煙 (Jungle)" },
                            new() { Id = "mu2-4", Type = "molotov", FromX = 620, FromY = 645, ToX = 562, ToY = 662, Color = "#f97316", Label = "三明治火" },
                            new() { Id = "mu2-5", Type = "flash", FromX = 755, FromY = 625, ToX = 615, ToY = 685, Color = "#a855f7", Label = "燈箱瞬爆閃" }
                        },
                        Drawings = new()
                        {
                            new() { Id = "md2-1", Type = "dashed", Color = "#f59e0b", Width = 2.5, Points = new() { new() { X = 655, Y = 760 }, new() { X = 555, Y = 760 } } }
                        }
                    },
                    new TacticPhase
                    {
                        Id = "m-p3",
                        Name = "3. 雙線進點與下包交叉",
                        Clock = "0:35",
                        Description = "清完死點下Triple包，轉守A1、A2與拱門三線交叉火力",
                        Players = new()
                        {
                            new() { Id = "mp1-1", Side = "T", Slot = 1, Color = "#facc15", Label = "1", X = 515, Y = 710, Angle = -165 },
                            new() { Id = "mp1-2", Side = "T", Slot = 2, Color = "#a855f7", Label = "2", X = 595, Y = 680, Angle = 155 },
                            new() { Id = "mp1-3", Side = "T", Slot = 3, Color = "#22c55e", Label = "3", X = 540, Y = 755, Angle = 180 },
                            new() { Id = "mp1-4", Side = "T", Slot = 4, Color = "#38bdf8", Label = "4", X = 625, Y = 755, Angle = -165 },
                            new() { Id = "mp1-5", Side = "T", Slot = 5, Color = "#f97316", Label = "5", X = 495, Y = 545, Angle = 100 },
                            new() { Id = "mp1-c1", Side = "CT", Slot = 1, Color = "#38bdf8", Label = "CT", X = 325, Y = 735, Angle = 15 },
                            new() { Id = "mp1-c2", Side = "CT", Slot = 2, Color = "#38bdf8", Label = "CT", X = 405, Y = 595, Angle = 40 }
                        },
                        Utilities = new()
                        {
                            new() { Id = "mu3-1", Type = "c4", FromX = 540, FromY = 755, ToX = 532, ToY = 762, Color = "#ef4444", Label = "Triple包", HasTrajectory = false },
                            new() { Id = "mu3-2", Type = "smoke", FromX = 595, FromY = 680, ToX = 395, ToY = 775, Color = "#a855f7", Label = "續警家煙", HasTrajectory = false }
                        },
                        Drawings = new()
                        {
                            new() { Id = "md3-1", Type = "arrow", Color = "#facc15", Width = 3.5, Points = new() { new() { X = 620, Y = 645 }, new() { X = 515, Y = 710 } } },
                            new() { Id = "md3-2", Type = "arrow", Color = "#38bdf8", Width = 3.5, Points = new() { new() { X = 670, Y = 760 }, new() { X = 625, Y = 755 } } },
                            new() { Id = "md3-3", Type = "arrow", Color = "#f97316", Width = 3, Points = new() { new() { X = 495, Y = 475 }, new() { X = 495, Y = 545 } } }
                        }
                    }
                }
            },

            // 2. CACHE (2026 Premier Season 5 Active Duty!) — aligned to de_cache_radar_psd.png
            new Tactic
            {
                Id = "cac-mid-a-split",
                Title = "Cache 中路控白箱夾擊A點",
                MapId = "cache",
                Side = "T",
                RoundType = "Full Buy",
                Site = "Split",
                Tags = new() { "Season 5", "中路夾A", "雙線進攻" },
                Notes = "【2026 Season 5 Cache 核心戰術】\n1. 開局車庫(Garage)直接丟 Z 字連接煙霧，阻斷中路大狙，並用燃燒彈清白箱(Whitebox)與通風管(Vent)。\n2. 中路 2 人拿下白箱後直轉公路(Highway)，同步給叉車(Forklift)壓迫。\n3. A大與鐵門(Squeaky)3人配合紅箱閃＋NBK燃燒彈同步爆出，四面夾死A包點CT。",
                CreatedAt = now.AddHours(-5),
                UpdatedAt = now.AddMinutes(-8),
                Roster = new()
                {
                    new() { Slot = 1, Color = "#facc15", Name = "P1 (黃)", Role = "Entry", Weapon = "AK-47", Task = "中路主攻手，打通風管並搶下白箱轉公路" },
                    new() { Slot = 2, Color = "#a855f7", Name = "P2 (紫)", Role = "Support", Weapon = "AK-47", Task = "車庫丟Z字煙 + 公路補槍與拉閃" },
                    new() { Slot = 3, Color = "#22c55e", Name = "P3 (綠)", Role = "IGL", Weapon = "AK-47", Task = "A大主攻，丟叉車煙並帶包進A點" },
                    new() { Slot = 4, Color = "#38bdf8", Name = "P4 (藍)", Role = "AWPer", Weapon = "AWP", Task = "A大架公路與紅箱反清，進點後架警家回防" },
                    new() { Slot = 5, Color = "#f97316", Name = "P5 (橘)", Role = "Lurker", Weapon = "AK-47", Task = "開鐵門(Squeaky)清死點與NBK，斷後防B回防" }
                },
                Phases = new()
                {
                    new TacticPhase
                    {
                        Id = "c-p1",
                        Name = "1. 車庫封Z煙搶中路",
                        Clock = "1:42",
                        Description = "封鎖Z字狙擊位，火清白箱拿下中路控制權",
                        Players = new()
                        {
                            new() { Id = "cp1-1", Side = "T", Slot = 1, Color = "#facc15", Label = "1", X = 540, Y = 540, Angle = 175 },
                            new() { Id = "cp1-2", Side = "T", Slot = 2, Color = "#a855f7", Label = "2", X = 605, Y = 545, Angle = 180 },
                            new() { Id = "cp1-3", Side = "T", Slot = 3, Color = "#22c55e", Label = "3", X = 485, Y = 365, Angle = -105 },
                            new() { Id = "cp1-4", Side = "T", Slot = 4, Color = "#38bdf8", Label = "4", X = 475, Y = 400, Angle = -95 },
                            new() { Id = "cp1-5", Side = "T", Slot = 5, Color = "#f97316", Label = "5", X = 560, Y = 295, Angle = -135 },
                            new() { Id = "cp1-c1", Side = "CT", Slot = 1, Color = "#38bdf8", Label = "CT", X = 300, Y = 520, Angle = 0 },
                            new() { Id = "cp1-c2", Side = "CT", Slot = 2, Color = "#38bdf8", Label = "CT", X = 415, Y = 235, Angle = 75 }
                        },
                        Utilities = new()
                        {
                            new() { Id = "cu1-1", Type = "smoke", FromX = 605, FromY = 545, ToX = 295, ToY = 520, Color = "#a855f7", Label = "Z字連接煙" },
                            new() { Id = "cu1-2", Type = "molotov", FromX = 540, FromY = 540, ToX = 410, ToY = 580, Color = "#facc15", Label = "白箱/通風口火" },
                            new() { Id = "cu1-3", Type = "flash", FromX = 605, FromY = 545, ToX = 460, ToY = 515, Color = "#a855f7", Label = "中路過牆閃" }
                        },
                        Drawings = new()
                        {
                            new() { Id = "cd1-1", Type = "arrow", Color = "#facc15", Width = 3.5, Points = new() { new() { X = 540, Y = 540 }, new() { X = 435, Y = 515 } } }
                        }
                    },
                    new TacticPhase
                    {
                        Id = "c-p2",
                        Name = "2. 公路＋A大＋鐵門三線夾A",
                        Clock = "0:48",
                        Description = "公路推進配合A大與鐵門同步爆閃，包夾叉車與紅箱",
                        Players = new()
                        {
                            new() { Id = "cp1-1", Side = "T", Slot = 1, Color = "#facc15", Label = "1", X = 328, Y = 360, Angle = -115 },
                            new() { Id = "cp1-2", Side = "T", Slot = 2, Color = "#a855f7", Label = "2", X = 328, Y = 455, Angle = -105 },
                            new() { Id = "cp1-3", Side = "T", Slot = 3, Color = "#22c55e", Label = "3", X = 455, Y = 275, Angle = -170 },
                            new() { Id = "cp1-4", Side = "T", Slot = 4, Color = "#38bdf8", Label = "4", X = 475, Y = 325, Angle = -160 },
                            new() { Id = "cp1-5", Side = "T", Slot = 5, Color = "#f97316", Label = "5", X = 495, Y = 200, Angle = 180 },
                            new() { Id = "cp1-c1", Side = "CT", Slot = 1, Color = "#38bdf8", Label = "CT", X = 192, Y = 395, Angle = -45 },
                            new() { Id = "cp1-c2", Side = "CT", Slot = 2, Color = "#38bdf8", Label = "CT", X = 310, Y = 210, Angle = 45 }
                        },
                        Utilities = new()
                        {
                            new() { Id = "cu2-1", Type = "smoke", FromX = 475, FromY = 325, ToX = 245, ToY = 335, Color = "#22c55e", Label = "卡車/警家煙" },
                            new() { Id = "cu2-2", Type = "molotov", FromX = 495, FromY = 200, ToX = 310, ToY = 195, Color = "#f97316", Label = "Quad死點火" },
                            new() { Id = "cu2-3", Type = "flash", FromX = 455, FromY = 275, ToX = 375, ToY = 255, Color = "#22c55e", Label = "A點高閃" },
                            new() { Id = "cu2-4", Type = "c4", FromX = 315, FromY = 275, ToX = 315, ToY = 275, Color = "#ef4444", Label = "A包點(預設)", HasTrajectory = false }
                        },
                        Drawings = new()
                        {
                            new() { Id = "cd2-1", Type = "arrow", Color = "#facc15", Width = 3.5, Points = new() { new() { X = 328, Y = 360 }, new() { X = 355, Y = 290 } } },
                            new() { Id = "cd2-2", Type = "arrow", Color = "#22c55e", Width = 3.5, Points = new() { new() { X = 455, Y = 275 }, new() { X = 345, Y = 275 } } },
                            new() { Id = "cd2-3", Type = "arrow", Color = "#f97316", Width = 3, Points = new() { new() { X = 495, Y = 200 }, new() { X = 365, Y = 210 } } }
                        }
                    }
                }
            },

            // 3. INFERNO — aligned to official de_inferno_radar_psd.png
            new Tactic
            {
                Id = "inf-b-exec",
                Title = "Inferno 香蕉道搶控轉B爆彈",
                MapId = "inferno",
                Side = "T",
                RoundType = "Full Buy",
                Site = "B",
                Tags = new() { "香蕉道", "B爆彈", "道具清點" },
                Notes = "【執行重點】\n1. 開局雙人手雷＋燃燒彈逼退車位(Car)CT，確保1:25前拿下香蕉道石板控制權。\n2. 留下1人中路佯攻牽制A點，待0:48集結進攻B點。\n3. 警家煙與棺材煙同時落地，燃燒彈燒死點與一箱，過牆瞬爆閃後全速進點下包。",
                CreatedAt = now.AddHours(-4),
                UpdatedAt = now.AddMinutes(-45),
                Roster = new()
                {
                    new() { Slot = 1, Color = "#facc15", Name = "P1 (黃)", Role = "Entry", Weapon = "AK-47", Task = "搶車位第一槍位，進點先清沙袋與死點" },
                    new() { Slot = 2, Color = "#a855f7", Name = "P2 (紫)", Role = "Support", Weapon = "AK-47", Task = "負責棺材煙(Coffins)與過牆瞬爆閃" },
                    new() { Slot = 3, Color = "#22c55e", Name = "P3 (綠)", Role = "IGL", Weapon = "AK-47", Task = "負責警家煙(CT)與一箱燃燒彈，帶包進點" },
                    new() { Slot = 4, Color = "#38bdf8", Name = "P4 (藍)", Role = "AWPer", Weapon = "AWP", Task = "開局架香蕉道防前壓，爆彈後架警家煙" },
                    new() { Slot = 5, Color = "#f97316", Name = "P5 (橘)", Role = "Lurker", Weapon = "AK-47", Task = "中路/二樓佯攻牽制，斷A轉B回防" }
                },
                Phases = new()
                {
                    new TacticPhase
                    {
                        Id = "i-p1",
                        Name = "1. 香蕉道奪取控制權",
                        Clock = "1:45",
                        Description = "手雷+燃燒彈清車位與沙袋，拿下石板前線",
                        Players = new()
                        {
                            new() { Id = "ip1-1", Side = "T", Slot = 1, Color = "#facc15", Label = "1", X = 440, Y = 515, Angle = -75 },
                            new() { Id = "ip1-2", Side = "T", Slot = 2, Color = "#a855f7", Label = "2", X = 438, Y = 575, Angle = -80 },
                            new() { Id = "ip1-3", Side = "T", Slot = 3, Color = "#22c55e", Label = "3", X = 442, Y = 625, Angle = -85 },
                            new() { Id = "ip1-4", Side = "T", Slot = 4, Color = "#38bdf8", Label = "4", X = 390, Y = 610, Angle = -65 },
                            new() { Id = "ip1-5", Side = "T", Slot = 5, Color = "#f97316", Label = "5", X = 545, Y = 660, Angle = -5 },
                            new() { Id = "ip1-c1", Side = "CT", Slot = 1, Color = "#38bdf8", Label = "CT", X = 565, Y = 335, Angle = 120 }
                        },
                        Utilities = new()
                        {
                            new() { Id = "iu1-1", Type = "he", FromX = 438, FromY = 575, ToX = 472, ToY = 410, Color = "#a855f7", Label = "車位雷" },
                            new() { Id = "iu1-2", Type = "molotov", FromX = 440, FromY = 515, ToX = 498, ToY = 365, Color = "#22c55e", Label = "石板/沙袋火" }
                        },
                        Drawings = new()
                        {
                            new() { Id = "id1-1", Type = "arrow", Color = "#facc15", Width = 3.5, Points = new() { new() { X = 440, Y = 515 }, new() { X = 480, Y = 395 } } }
                        }
                    },
                    new TacticPhase
                    {
                        Id = "i-p2",
                        Name = "2. B點雙煙+清點燃燒彈",
                        Clock = "0:48",
                        Description = "警家煙、棺材煙同步落地，一箱火＋過牆閃進點下包",
                        Players = new()
                        {
                            new() { Id = "ip1-1", Side = "T", Slot = 1, Color = "#facc15", Label = "1", X = 562, Y = 352, Angle = -105 },
                            new() { Id = "ip1-2", Side = "T", Slot = 2, Color = "#a855f7", Label = "2", X = 485, Y = 385, Angle = -80 },
                            new() { Id = "ip1-3", Side = "T", Slot = 3, Color = "#22c55e", Label = "3", X = 520, Y = 380, Angle = -95 },
                            new() { Id = "ip1-4", Side = "T", Slot = 4, Color = "#38bdf8", Label = "4", X = 468, Y = 430, Angle = -75 },
                            new() { Id = "ip1-5", Side = "T", Slot = 5, Color = "#f97316", Label = "5", X = 635, Y = 665, Angle = -15 },
                            new() { Id = "ip1-c1", Side = "CT", Slot = 1, Color = "#38bdf8", Label = "CT", X = 572, Y = 138, Angle = 115 }
                        },
                        Utilities = new()
                        {
                            new() { Id = "iu2-1", Type = "smoke", FromX = 520, FromY = 380, ToX = 615, ToY = 220, Color = "#22c55e", Label = "警家煙 (CT)" },
                            new() { Id = "iu2-2", Type = "smoke", FromX = 485, FromY = 385, ToX = 565, ToY = 140, Color = "#a855f7", Label = "棺材煙 (Coffins)" },
                            new() { Id = "iu2-3", Type = "molotov", FromX = 562, FromY = 352, ToX = 445, ToY = 185, Color = "#facc15", Label = "一箱/死點火" },
                            new() { Id = "iu2-4", Type = "flash", FromX = 485, FromY = 385, ToX = 540, ToY = 265, Color = "#a855f7", Label = "過牆瞬爆閃" },
                            new() { Id = "iu2-5", Type = "c4", FromX = 485, FromY = 225, ToX = 485, ToY = 225, Color = "#ef4444", Label = "B包點", HasTrajectory = false }
                        },
                        Drawings = new()
                        {
                            new() { Id = "id2-1", Type = "arrow", Color = "#facc15", Width = 3.5, Points = new() { new() { X = 562, Y = 352 }, new() { X = 510, Y = 245 } } }
                        }
                    }
                }
            },

            // 4. ANUBIS (2026 Reworked Layout!) — aligned to official de_anubis_radar_psd.png
            new Tactic
            {
                Id = "anu-ct-def",
                Title = "Anubis (2026新版) CT 2-1-2 反清防守",
                MapId = "anubis",
                Side = "CT",
                RoundType = "Full Buy",
                Site = "Default",
                Tags = new() { "2026新版", "CT防守", "中門反清" },
                Notes = "【2026 Anubis 改版對應防守】\n1. 新版中門方向反轉且橋洞位移至中門前：AWPer 在中路雙門架第一時間資訊，配合B區小黑屋(E-Box)隊友利用水下手雷反清。\n2. B點善用 2026 新增的小黑屋頂洞投擲防爆彈閃光與滅火煙。\n3. A點利用台階上方新版掩體箱位建立一近一遠交叉火力。",
                CreatedAt = now.AddHours(-2),
                UpdatedAt = now.AddMinutes(-25),
                Roster = new()
                {
                    new() { Slot = 1, Color = "#38bdf8", Name = "P1 (藍)", Role = "AWPer", Weapon = "AWP", Task = "中路新版雙門架點抽人，被封煙後退守連接" },
                    new() { Slot = 2, Color = "#facc15", Name = "P2 (黃)", Role = "Entry", Weapon = "M4A1-S", Task = "A點利用台階上方新版箱位架A大近點" },
                    new() { Slot = 3, Color = "#22c55e", Name = "P3 (綠)", Role = "IGL", Weapon = "M4A4", Task = "A高台/天堂補防位，隨時支援中路" },
                    new() { Slot = 4, Color = "#a855f7", Name = "P4 (紫)", Role = "Support", Weapon = "M4A1-S", Task = "小黑屋連接位，水下反清雷＋頂洞支援閃" },
                    new() { Slot = 5, Color = "#f97316", Name = "P5 (橘)", Role = "Lurker", Weapon = "MP9", Task = "B包點主守，單向煙拖延B外進攻" }
                },
                Phases = new()
                {
                    new TacticPhase
                    {
                        Id = "a-p1",
                        Name = "1. 預設防守與水下反清",
                        Clock = "1:50",
                        Description = "2A - 1Mid - 2B 針對 2026 新版中門與水下投擲前期反制道具",
                        Players = new()
                        {
                            new() { Id = "ap1-1", Side = "CT", Slot = 1, Color = "#38bdf8", Label = "1", X = 562, Y = 410, Angle = 90 },
                            new() { Id = "ap1-2", Side = "CT", Slot = 2, Color = "#facc15", Label = "2", X = 755, Y = 290, Angle = 95 },
                            new() { Id = "ap1-3", Side = "CT", Slot = 3, Color = "#22c55e", Label = "3", X = 648, Y = 365, Angle = 75 },
                            new() { Id = "ap1-4", Side = "CT", Slot = 4, Color = "#a855f7", Label = "4", X = 395, Y = 580, Angle = 5 },
                            new() { Id = "ap1-5", Side = "CT", Slot = 5, Color = "#f97316", Label = "5", X = 355, Y = 485, Angle = 115 }
                        },
                        Utilities = new()
                        {
                            new() { Id = "au1-1", Type = "he", FromX = 395, FromY = 580, ToX = 560, ToY = 580, Color = "#a855f7", Label = "水下反清雷" },
                            new() { Id = "au1-2", Type = "molotov", FromX = 755, FromY = 290, ToX = 815, ToY = 440, Color = "#facc15", Label = "A大拖延火" },
                            new() { Id = "au1-3", Type = "smoke", FromX = 355, FromY = 485, ToX = 240, ToY = 595, Color = "#f97316", Label = "B外單向煙" }
                        },
                        Drawings = new()
                        {
                            new() { Id = "ad1-1", Type = "dashed", Color = "#38bdf8", Width = 2.5, Points = new() { new() { X = 562, Y = 410 }, new() { X = 562, Y = 555 } } },
                            new() { Id = "ad1-2", Type = "dashed", Color = "#facc15", Width = 2.5, Points = new() { new() { X = 648, Y = 365 }, new() { X = 760, Y = 445 } } }
                        }
                    },
                    new TacticPhase
                    {
                        Id = "a-p2",
                        Name = "2. B區遇襲與A區回防",
                        Clock = "1:05",
                        Description = "B點遭遇進攻，中路與A區高台經警家快速轉點包夾回防",
                        Players = new()
                        {
                            new() { Id = "ap1-1", Side = "CT", Slot = 1, Color = "#38bdf8", Label = "1", X = 355, Y = 315, Angle = 120 },
                            new() { Id = "ap1-2", Side = "CT", Slot = 2, Color = "#facc15", Label = "2", X = 740, Y = 260, Angle = 110 },
                            new() { Id = "ap1-3", Side = "CT", Slot = 3, Color = "#22c55e", Label = "3", X = 465, Y = 275, Angle = 155 },
                            new() { Id = "ap1-4", Side = "CT", Slot = 4, Color = "#a855f7", Label = "4", X = 395, Y = 540, Angle = -120 },
                            new() { Id = "ap1-5", Side = "CT", Slot = 5, Color = "#f97316", Label = "5", X = 305, Y = 435, Angle = 85 }
                        },
                        Utilities = new()
                        {
                            new() { Id = "au2-1", Type = "flash", FromX = 395, FromY = 540, ToX = 335, ToY = 520, Color = "#a855f7", Label = "小黑屋反清閃" },
                            new() { Id = "au2-2", Type = "smoke", FromX = 305, FromY = 435, ToX = 255, ToY = 575, Color = "#f97316", Label = "B外續煙" }
                        },
                        Drawings = new()
                        {
                            new() { Id = "ad2-1", Type = "dashed", Color = "#38bdf8", Width = 2.5, Points = new() { new() { X = 355, Y = 315 }, new() { X = 335, Y = 455 } } }
                        }
                    }
                }
            },

            // 5. DUST II — aligned to official de_dust2_radar_psd.png
            new Tactic
            {
                Id = "d2-a-split",
                Title = "Dust II XBOX煙中門夾A小快攻",
                MapId = "dust2",
                Side = "T",
                RoundType = "Force Buy",
                Site = "Split",
                Tags = new() { "A小", "強起局", "夾擊" },
                Notes = "【執行重點】\n1. 開局立刻丟出 XBOX 煙霧，屏蔽中門大狙視線。\n2. 3人走A小樓梯集結，1人A大清藍箱並製造壓力，1人中門架防B1前壓。\n3. 雙閃上A小清斜坡與警家，同步進A點下包控A小高點。",
                CreatedAt = now.AddHours(-1),
                UpdatedAt = now.AddMinutes(-30),
                Roster = new()
                {
                    new() { Slot = 1, Color = "#facc15", Name = "P1 (黃)", Role = "Entry", Weapon = "Galil AR", Task = "搶A小樓梯第一身位，清A小近點" },
                    new() { Slot = 2, Color = "#a855f7", Name = "P2 (紫)", Role = "Support", Weapon = "MAC-10", Task = "丟XBOX煙 + 雙A小瞬爆閃" },
                    new() { Slot = 3, Color = "#22c55e", Name = "P3 (綠)", Role = "IGL", Weapon = "AK-47", Task = "A小第三身位補槍並帶包進A點" },
                    new() { Slot = 4, Color = "#38bdf8", Name = "P4 (藍)", Role = "AWPer", Weapon = "SSG 08", Task = "中門架防CT前壓，後期穿中門夾擊警家" },
                    new() { Slot = 5, Color = "#f97316", Name = "P5 (橘)", Role = "Lurker", Weapon = "Desert Eagle", Task = "A大清藍箱，進點時從斜坡同步拉出" }
                },
                Phases = new()
                {
                    new TacticPhase
                    {
                        Id = "d-p1",
                        Name = "1. XBOX煙與搶A小",
                        Clock = "1:45",
                        Description = "封鎖中門狙擊，快速搶佔A小樓梯並雙閃進A",
                        Players = new()
                        {
                            new() { Id = "dp1-1", Side = "T", Slot = 1, Color = "#facc15", Label = "1", X = 560, Y = 400, Angle = -25 },
                            new() { Id = "dp1-2", Side = "T", Slot = 2, Color = "#a855f7", Label = "2", X = 472, Y = 455, Angle = -55 },
                            new() { Id = "dp1-3", Side = "T", Slot = 3, Color = "#22c55e", Label = "3", X = 468, Y = 515, Angle = -75 },
                            new() { Id = "dp1-4", Side = "T", Slot = 4, Color = "#38bdf8", Label = "4", X = 455, Y = 530, Angle = -90 },
                            new() { Id = "dp1-5", Side = "T", Slot = 5, Color = "#f97316", Label = "5", X = 770, Y = 565, Angle = -65 },
                            new() { Id = "dp1-c1", Side = "CT", Slot = 1, Color = "#38bdf8", Label = "CT", X = 795, Y = 165, Angle = 145 }
                        },
                        Utilities = new()
                        {
                            new() { Id = "du1-1", Type = "smoke", FromX = 468, FromY = 515, ToX = 478, ToY = 400, Color = "#a855f7", Label = "XBOX煙" },
                            new() { Id = "du1-2", Type = "flash", FromX = 560, FromY = 400, ToX = 635, ToY = 300, Color = "#facc15", Label = "A小瞬爆閃" },
                            new() { Id = "du1-3", Type = "smoke", FromX = 630, FromY = 355, ToX = 610, ToY = 230, Color = "#22c55e", Label = "警家過點煙" }
                        },
                        Drawings = new()
                        {
                            new() { Id = "dd1-1", Type = "arrow", Color = "#facc15", Width = 3.5, Points = new() { new() { X = 560, Y = 400 }, new() { X = 635, Y = 335 }, new() { X = 755, Y = 195 } } },
                            new() { Id = "dd1-2", Type = "arrow", Color = "#f97316", Width = 3, Points = new() { new() { X = 770, Y = 565 }, new() { X = 860, Y = 355 } } }
                        }
                    },
                    new TacticPhase
                    {
                        Id = "d-p2",
                        Name = "2. 雙閃上A小同步A大夾擊",
                        Clock = "0:52",
                        Description = "A小三人配合瞬爆閃清斜坡下包，A大與中門同步包夾警家",
                        Players = new()
                        {
                            new() { Id = "dp1-1", Side = "T", Slot = 1, Color = "#facc15", Label = "1", X = 745, Y = 215, Angle = -25 },
                            new() { Id = "dp1-2", Side = "T", Slot = 2, Color = "#a855f7", Label = "2", X = 635, Y = 305, Angle = -65 },
                            new() { Id = "dp1-3", Side = "T", Slot = 3, Color = "#22c55e", Label = "3", X = 635, Y = 365, Angle = -85 },
                            new() { Id = "dp1-4", Side = "T", Slot = 4, Color = "#38bdf8", Label = "4", X = 460, Y = 355, Angle = -85 },
                            new() { Id = "dp1-5", Side = "T", Slot = 5, Color = "#f97316", Label = "5", X = 860, Y = 340, Angle = -95 },
                            new() { Id = "dp1-c1", Side = "CT", Slot = 1, Color = "#38bdf8", Label = "CT", X = 790, Y = 125, Angle = 135 }
                        },
                        Utilities = new()
                        {
                            new() { Id = "du2-1", Type = "flash", FromX = 635, FromY = 305, ToX = 740, ToY = 225, Color = "#a855f7", Label = "A點進攻閃" },
                            new() { Id = "du2-2", Type = "smoke", FromX = 635, FromY = 365, ToX = 610, ToY = 225, Color = "#22c55e", Label = "警家封煙" },
                            new() { Id = "du2-3", Type = "c4", FromX = 785, FromY = 175, ToX = 785, ToY = 175, Color = "#ef4444", Label = "A包點", HasTrajectory = false }
                        },
                        Drawings = new()
                        {
                            new() { Id = "dd2-1", Type = "arrow", Color = "#facc15", Width = 3.5, Points = new() { new() { X = 745, Y = 215 }, new() { X = 785, Y = 175 } } }
                        }
                    }
                }
            }
        };
    }
}
