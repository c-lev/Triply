using System.ComponentModel.DataAnnotations;

namespace server.Model
{
   public  class Sites
    {
        [Key]
        public Guid Id {get;set;}
        public string SiteName{get;set;}
        public int X{get;set;}
        public int Y{get;set;}
        public Guid InterestsId{get;set;}
        public Interests Interests{get;set;}
        public Guid EreaId{get;set;}
        public Erea Ereas{get;set;}
        public List<DetailsOfLtinerary> detailsOfLtinerary{get;set;}

    }
}