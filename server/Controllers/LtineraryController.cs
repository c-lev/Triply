using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Server.Data;
using Server.Model;

[ApiController]
[Route("api/[controller]")]
public class LtineraryController : ControllerBase
{
    private readonly AllTables _context;
    public LtineraryController(AllTables context) => _context = context;

    [HttpPost("Ltinerary")]
    public async Task<ActionResult<Ltinerary>> CreateLtinerary(LtineraryDBO ltinerary)
    {
        var ltineraryEntity = new Ltinerary
        {
            Id = Guid.NewGuid(),
            DateTime = ltinerary.DateTime,
            UsersId = ltinerary.UsersId
        };
        _context.ltineraries.Add(ltineraryEntity);
        await _context.SaveChangesAsync();
        return Ok(ltineraryEntity);
        // return CreatedAtAction(nameof(GetUser), new { name = user.Name, Phone = user.Phone, Email = user.Email }, userEntity);
    }




    // GET - מביא מסלולים קודמים לפי מזהה משתמש
    [HttpGet("{id}")]
    public async Task<ActionResult<IEnumerable<Interests>>> GetItineraries(Guid id)
    {
        return await _context.interests.Where(i => i.Id == id).ToListAsync();
    }

    // DELETE - מחיקת מסלול לפי מזהה
    // [HttpDelete("{id}")]
    // public async Task<IActionResult> DeleteItinerary(Guid id)
    // {
    //     var ltineraries = await _context.ltineraries.FindAsync(id);
    //     Console.WriteLine($"itinerary:{ltineraries}  id:{id} ");
    //     if (ltineraries == null) return NotFound();
    //     _context.ltineraries.Remove(ltineraries);
    //     await _context.SaveChangesAsync();
    //     return NoContent();
    // }
}