using System.ComponentModel.DataAnnotations;
// using System.Collections.Generic;
// using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.Identity.Client;
namespace Server.Model
{
   public  class Sites
    {
        [Key]
        public Guid Id {get;set;}
        public string SiteName{get;set;}
        public int X{get;set;}
        public int Y{get;set;}
        public Guid InterestsId{get;set;}
        [ForeignKey("InterestsId")]
        public Interests Interests{get;set;}
        public Guid EreaId{get;set;}
        [ForeignKey("EreaId")]
        public Erea Ereas{get;set;}
        public List<DetailsOfLtinerary> detailsOfLtinerary{get;set;}
        public bool enabled{get;set;} = true;
        public DateTime dateNoEnabked{get;set;}
        public string descriptionNoEnabked{get;set;}
        public int stayTime{get;set;}
        public int openingHours{get;set;}
        public int closingTime{get;set;}


    }

     public  class SitesDTO
    {
        public string SiteName{get;set;}
        public int X{get;set;}
        public int Y{get;set;}
        public Guid InterestsId{get;set;}
        public Guid EreaId{get;set;}
        public int stayTime{get;set;}
        public int openingHours{get;set;}
        public int closingTime{get;set;}
    }
}