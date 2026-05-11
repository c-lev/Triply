using System.ComponentModel.DataAnnotations;
using Azure.Core.Pipeline;

namespace server.Model
{
    public class Ltinerary
    {
        [Key]
        public Guid Id {get;set;}
        public DateTime DateTime {get;set;}
         public Guid UserId {get;set;}
                
        public Users Users {get;set;}
        public List<DetailsOfLtinerary> detailsOfLtinerary{get;set;}
    }
}