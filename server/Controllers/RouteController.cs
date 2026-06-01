using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Server.Model;
using Server.Data;
using Server.Model;
using System.ComponentModel;

namespace TravelAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SiteController : ControllerBase
    {
        private readonly AllTables _context;
        public SiteController(AllTables context) => _context = context;

        // POST - יצירת אתר חדש
        [HttpPost]
        public async Task<ActionResult<Sites>> CreateSite(SitesDTO site)
        {
            var siteEntity = new Sites
            {
                Id = Guid.NewGuid(),
                SiteName = site.SiteName,
                X = site.X,
                Y = site.Y,
                InterestsId = site.InterestsId,
                EreaId = site.EreaId,
            };
            _context.sites.Add(siteEntity);
            await _context.SaveChangesAsync();
            return Ok(siteEntity);
            // return CreatedAtAction(nameof(GetSite), new { id = siteEntity.Id }, siteEntity);
        }

        // GET - כל האתרים
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Sites>>> GetSites()
        {
            return await _context.sites.ToListAsync();
        }

        // GET - אתר לפי מזהה
        [HttpGet("site/{id}")]
        public async Task<ActionResult<Sites>> GetSite(Guid id)
        {
            var site = await _context.sites.FindAsync(id);
            if (site == null) return NotFound();
            return site;
        }

        //  GET - אתר לפי מזהה
        [HttpGet("Area/{idArea}")]
       
        public async Task<ActionResult<List<Sites>>> GetSiteOfArea(Guid idArea)
        {
            // קבלת כל האתרים ששייכים לאזור הנתון
            var sites = await _context.sites
                .Where(s => s.EreaId == idArea)
                .ToListAsync();

            // אם אין אתרים מתאימים, מחזירים NotFound
            if (sites == null || sites.Count == 0)
                return NotFound();

            // אחרת, מחזירים את רשימת האתרים
            return Ok(sites);
        }

        // DELETE - מחיקת אתר
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSite(Guid id)
        {
            var site = await _context.sites.FindAsync(id);
            if (site == null) return NotFound();
            _context.sites.Remove(site);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}