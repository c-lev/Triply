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
                stayTime = site.stayTime,
                openingHours = site.openingHours,
                closingTime = site.closingTime,

            };
            if (site == null) return NotFound();

            _context.sites.Add(siteEntity);
            await _context.SaveChangesAsync();
            return Ok(siteEntity);
            // return CreatedAtAction(nameof(GetSite), new { id = siteEntity.Id }, siteEntity);
        }

        // GET - כל האתרים
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Sites>>> GetSites()
        {    
            var sites = await _context.sites
            .Where(s => s.enabled).ToListAsync();
            return sites;
        }

        // GET - אתר לפי מזהה
        [HttpGet("site/{id}")]
        public async Task<ActionResult<Sites>> GetSite(Guid id)
        {
            var site = await _context.sites.FindAsync(id);
            if (!site.enabled){site = null;}
            if (site == null) return NotFound();
            return Ok(site);
        }

        //  GET - אתר לפי מזהה
        [HttpGet("Area/{idArea}")]
       
        public async Task<ActionResult<List<Sites>>> GetSiteOfArea(Guid idArea)
        {
            var sites = await _context.sites
                .Where(s => s.EreaId == idArea && s.enabled)
                .ToListAsync();
            if (sites == null || sites.Count == 0)
                return NotFound();
            return Ok(sites);
        }

        // DELETE - מחיקת אתר
        [HttpPut("{id}/{description}")]
        public async Task<IActionResult> DeleteSite(Guid id,string description)
        {
            var site = await _context.sites.FindAsync(id);
            if (!site.enabled){site = null;}
            if (site == null) return NotFound();
            site.descriptionNoEnabked = description;
            site.dateNoEnabked = DateTime.Today;
            site.enabled = false;
            await _context.SaveChangesAsync();
            return Ok(site);
        }
    }
}