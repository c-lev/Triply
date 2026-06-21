using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Server.Data;
using Server.Model;

[ApiController]
[Route("api/[controller]")]
public class DetailsOfItineraryController : ControllerBase
{
    private readonly AllTables _context;
    public DetailsOfItineraryController(AllTables context) => _context = context;

    [HttpPost()]
    public async Task<ActionResult<DetailsOfLtinerary>> CreateDetailsOfLtinerary(DetailsOfLtineraryDBO detailsOfLtinerary)
    {
        var detailsOfLtineraryEntity = new DetailsOfLtinerary
        {
            Id = Guid.NewGuid(),
            Time = detailsOfLtinerary.Time,
            Place = detailsOfLtinerary.Place,
            LtineraryId = detailsOfLtinerary.LtineraryId,
            SiteId = detailsOfLtinerary.SiteId
        };

        _context.detailsOfLtineraries.Add(detailsOfLtineraryEntity);
        await _context.SaveChangesAsync();

        return Ok(detailsOfLtineraryEntity);
    }

    [HttpGet("{idLtinerary}")]
    public async Task<ActionResult<List<DetailsOfLtinerary>>> GetDetailsOfLtinerary(Guid idLtinerary)
    {
        var detailsOfLtinerary = await _context.detailsOfLtineraries
        .Where(d=> d.LtineraryId ==idLtinerary).ToListAsync();
        if(detailsOfLtinerary == null || detailsOfLtinerary.Count == 0)return NotFound();
        return detailsOfLtinerary;
    }



    
    
}