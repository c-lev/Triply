using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace Server.Model
{
    // [Keyless]
  //  [PrimaryKey(nameof(LtinerarieId), nameof(SiteId))]
    public class DetailsOfLtinerary
    {

        [Key]
        public Guid Id { get; set; }
       
        public int Time { get; set; }
        public int Place { get; set; }
        public Guid LtineraryId{get;set;}
        public Guid SiteId{get;set;}
         public Ltinerary Ltinerary { get; set; }
        public Sites Sites { get; set; }
    }

    public class DetailsOfLtineraryDBO
    {

        public int Time { get; set; }
        public int Place { get; set; }
        public Guid LtineraryId{get;set;}
        public Guid SiteId{get;set;}
        
    }
}