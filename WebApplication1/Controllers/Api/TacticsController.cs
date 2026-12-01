using Microsoft.AspNetCore.Mvc;
using WebApplication1.Models;
using WebApplication1.Services;

namespace WebApplication1.Controllers.Api;

[ApiController]
[Route("api/[controller]")]
public class TacticsController : ControllerBase
{
    private readonly TacticStore _store;

    public TacticsController(TacticStore store)
    {
        _store = store;
    }

    [HttpGet]
    public async Task<ActionResult<List<Tactic>>> GetAll(
        [FromQuery] string? map = null,
        [FromQuery] string? side = null,
        [FromQuery] string? roundType = null,
        [FromQuery] string? search = null)
    {
        var items = await _store.GetAllAsync(map, side, roundType, search);
        return Ok(items);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Tactic>> GetById(string id)
    {
        var tactic = await _store.GetByIdAsync(id);
        return tactic is null ? NotFound() : Ok(tactic);
    }

    [HttpPost]
    public async Task<ActionResult<Tactic>> Create([FromBody] Tactic tactic)
    {
        var created = await _store.CreateAsync(tactic);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<Tactic>> Update(string id, [FromBody] Tactic tactic)
    {
        var updated = await _store.UpdateAsync(id, tactic);
        return updated is null ? NotFound() : Ok(updated);
    }

    [HttpPost("{id}/duplicate")]
    public async Task<ActionResult<Tactic>> Duplicate(string id)
    {
        var clone = await _store.DuplicateAsync(id);
        return clone is null ? NotFound() : Ok(clone);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        var deleted = await _store.DeleteAsync(id);
        return deleted ? NoContent() : NotFound();
    }

    [HttpGet("export")]
    public async Task<ActionResult<List<Tactic>>> ExportAll()
    {
        var items = await _store.GetAllAsync();
        return Ok(items);
    }

    [HttpPost("import")]
    public async Task<ActionResult<object>> Import([FromBody] List<Tactic> tactics)
    {
        if (tactics is null || tactics.Count == 0)
        {
            return BadRequest(new { message = "沒有可匯入的戰術資料" });
        }

        var count = await _store.ImportAsync(tactics);
        return Ok(new { imported = count });
    }
}

