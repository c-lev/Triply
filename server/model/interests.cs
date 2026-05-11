using System.ComponentModel.DataAnnotations;

namespace server.Model
{
    public class Interests
    {
        [Key]
        public Guid Id { get; set; }
        public string InterestsName { get; set; }

        public List<StartDataBase> startDataBases { get; set; }
        public List<Sites> sites{get;set;}
    }
}