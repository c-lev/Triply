using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Server.Data;

[ApiController]
[Route("api/[controller]")]


public class FullController : ControllerBase
{
    private readonly AllTables _context;

    public FullController(AllTables context) => _context = context;

    [HttpPost("full")]
    public async Task<ActionResult> GetFull([FromBody] Guid customerId)
    {
        var data = await _context.ltineraries
      .Where(t => t.UsersId == customerId)
      .Include(t => t.detailsOfLtinerary)
          .ThenInclude(d => d.Sites)
      .ToListAsync();

        foreach (var item in data)
        {
            item.detailsOfLtinerary = item.detailsOfLtinerary
                .OrderBy(d => d.Place)
                .ToList();
        }

        return Ok(data);
    }
}