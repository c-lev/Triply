using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace server.Model
{
    // [Keyless]
  //  [PrimaryKey(nameof(LtinerarieId), nameof(SiteId))]
    public class DetailsOfLtinerary
    {

        // [Key]
        // public Guid Id { get; set; }
       
        public int Time { get; set; }
        public int Place { get; set; }
        public Guid LtinerarieId{get;set;}
        public Guid SiteId{get;set;}
         public Ltinerary Ltineraries { get; set; }
        public Sites Sites { get; set; }
    }
}