using System.ComponentModel.DataAnnotations;

namespace Server.Model
{
    public class Types
    {
        [Key]
        public Guid Id { get; set; }= Guid.NewGuid();
        public string TypeName { get; set; }
        // public List<StartDataBase> startDataBase{get;set;}
    }
}