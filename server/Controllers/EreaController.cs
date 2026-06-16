using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Primitives;
using Server.Data;
using Server.Model;

[ApiController]
[Route("api/[controller]")]

public class EreaController : ControllerBase
{
    private readonly AllTables _context;
    public EreaController(AllTables context) => _context = context;

    [HttpGet("name")]
    public async Task<ActionResult<Erea>> GetEreaId(String name)
    {
        var id = await _context.ereas
        .FirstOrDefaultAsync(e => e.EreaName == name);
        if(id == null){return NotFound();}
        return Ok(id);
    }
}