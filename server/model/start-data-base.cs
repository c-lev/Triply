using System.ComponentModel.DataAnnotations;

namespace server.Model
{
    public class StartDataBase
    {

        [Key]
        public Guid Id { get; set; }
        public DateTime DateTime { get; set; }
        public int TripDuration { get; set; }
        public int X { get; set; }
        public int Y { get; set; }
        public Guid UserId { get; set; }
        public Guid AreaId { get; set; }
        public Guid TypeId { get; set; }
        public Guid InterestsId { get; set; }
        public Users Users { get; set; }
        public Erea Areas { get; set; }
        public Types Types { get; set; }
        public Interests Interests { get; set; }
    }
}