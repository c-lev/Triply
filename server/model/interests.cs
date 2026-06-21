using System.ComponentModel.DataAnnotations;

namespace Server.Model
{
    public class Interests
    {
        [Key]
        public Guid Id { get; set; }= Guid.NewGuid();
        public string InterestsName { get; set; }

        // public List<StartDataBase> startDataBases { get; set; }
        public List<Sites> sites{get;set;}
    }

    public class InterestsDTO
    {
        [Key]
        public Guid Id { get; set; }= Guid.NewGuid();
        public string InterestsName { get; set; }

        // public List<StartDataBase> startDataBases { get; set; }
        public List<Sites> sites{get;set;}
    }
}