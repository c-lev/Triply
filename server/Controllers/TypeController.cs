using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Primitives;
using Server.Data;
using Server.Model;

[ApiController]
[Route("api/[controller]")]

public class TypeController : ControllerBase
{
    private readonly AllTables _context;
    public TypeController(AllTables context) => _context = context;


    [HttpGet("names")]
    public async Task<ActionResult<List<string>>> GetTypeNames()
    {
        var names = await _context.types
            .Select(e => e.TypeName)
            .ToListAsync();

        return Ok(names);
    }
}
