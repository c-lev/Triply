using System.ComponentModel.DataAnnotations;

namespace server.Model
{
    public class Erea
    {
        [Key]
        public Guid Id{get;set;}
        public string EreaName{get;set;}
        public List<StartDataBase> startDataBase{get;set;}
        public List<Sites> sites{get;set;}
    }
}