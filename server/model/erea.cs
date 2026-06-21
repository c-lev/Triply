using System.ComponentModel.DataAnnotations;

namespace Server.Model
{
    public class Erea
    {
        [Key]
        public Guid Id{get;set;} = Guid.NewGuid();
        public string EreaName{get;set;}
        public List<Sites> sites{get;set;}
    }
}