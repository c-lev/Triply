using System.ComponentModel.DataAnnotations;

namespace server.Model
{
    public class Types
    {
        [Key]
        public Guid Id { get; set; }
        public string TypeName { get; set; }
        public List<StartDataBase> startDataBase{get;set;}
    }
}