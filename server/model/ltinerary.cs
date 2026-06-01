using System.ComponentModel.DataAnnotations;
using Azure.Core.Pipeline;

namespace Server.Model
{
    public class Ltinerary
    {
        [Key]
        public Guid Id {get;set;}
        public DateTime DateTime {get;set;}
         public Guid UsersId {get;set;}
                
        public Users Users {get;set;}
        public List<DetailsOfLtinerary> detailsOfLtinerary{get;set;}
    }
    
    public class LtineraryDBO
    {
        public DateTime DateTime {get;set;}
         public Guid UsersId {get;set;}
    }
}