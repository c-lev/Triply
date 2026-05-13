using Microsoft.EntityFrameworkCore;
using server.Model;

namespace server.Data
{

     public class AllTables : DbContext
     {
          public DbSet<DetailsOfLtinerary> detailsOfLtineraries { get; set; }
          public DbSet<Erea> ereas { get; set; }
          public DbSet<Interests> interests { get; set; }
          public DbSet<Ltinerary> ltineraries { get; set; }
          public DbSet<Sites> sites { get; set; }
          public DbSet<StartDataBase> startDataBases { get; set; }
          public DbSet<Types> types { get; set; }
          public DbSet<Users> users { get; set; }
          public AllTables(DbContextOptions<AllTables> options)
            : base(options)
          {

          }
          protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
          {
               optionsBuilder.UseSqlServer("Server=localhost, 1434;Database=a&gDB;User Id=SA;Password=Mc408105302;MultipleActiveResultSets=true;TrustServerCertificate=True;"); // שנה את ה-connection string לפי הצורך
          }

          protected override void OnModelCreating(ModelBuilder modelBuilder)
          {
     //           modelBuilder.Entity<DetailsOfLtinerary>()
     //               .HasKey(c => new { c.LtinerarieId, c.SiteId });

     //           modelBuilder.Entity<DetailsOfLtinerary>()
     //  .HasOne(d => d.Sites)             // כל מופע של DetailsOfLtinerary שייך ל-Site אחד
     //  .WithMany(s => s.detailsOfLtinerary) // לכל Site יכולים להיות כמה מופעים של DetailsOfLtinerary
     //  .HasForeignKey(d => d.SiteId)
     //  .OnDelete(DeleteBehavior.Restrict);
     //           base.OnModelCreating(modelBuilder);

     //           modelBuilder.Entity<DetailsOfLtinerary>()
     //       .HasOne(d => d.Ltinerary)             // כל מופע של DetailsOfLtinerary שייך ל-Site אחד
     //       .WithMany(s => s.detailsOfLtinerary) // לכל Site יכולים להיות כמה מופעים של DetailsOfLtinerary
     //       .HasForeignKey(d => d.LtinerarieId)
     //       .OnDelete(DeleteBehavior.Restrict);
     //           base.OnModelCreating(modelBuilder);
          }



     }
}

