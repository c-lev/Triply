
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Primitives;
using Server.Data;
using Server.Model;

[ApiController]
[Route("api/[controller]")]

public class InterestsController : ControllerBase
{
    private readonly AllTables _context;
    public InterestsController(AllTables context) => _context = context;


    [HttpGet("names")]
    public async Task<ActionResult<List<string>>> GetTypeNames()
    {
        var names = await _context.interests
            .Select(e => e.InterestsName)
            .ToListAsync();

        return Ok(names);
    }
}