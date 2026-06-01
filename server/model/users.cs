using System.ComponentModel.DataAnnotations;
using Microsoft.Identity.Client;

namespace Server.Model
{
    public class Users
    {
        [Key]

        public Guid Id { get; set; }
        public string Name { get; set; }
        public string Phone{get; set;}
        public string Email{get;set;}
        // public List<StartDataBase> startDataBase{get;set;}
       public List<Ltinerary> ltinerary{get;set;}

    }
    public class UsersDTO
    {
        public string Name { get; set; }
        public string Phone{get; set;}
        public string Email{get;set;}

    }
}