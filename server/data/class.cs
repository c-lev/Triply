using Microsoft.EntityFrameworkCore;
using Server.Model;

namespace Server.Data
{


     public class AllTables : DbContext
     {
          
          public DbSet<DetailsOfLtinerary> detailsOfLtineraries { get; set; }
          public DbSet<Erea> ereas { get; set; }
          public DbSet<Interests> interests { get; set; }
          public DbSet<Ltinerary> ltineraries { get; set; }
          public DbSet<Sites> sites { get; set; }
        //   public DbSet<StartDataBase> startDataBases { get; set; }
          public DbSet<Types> types { get; set; }
          public DbSet<Users> users { get; set; }
          public AllTables(DbContextOptions<AllTables> options)
            : base(options)
          {

          }
          protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
          {
               // var builder = WebApplication.CreateBuilder(args);
               var value = Environment.GetEnvironmentVariable("ConnectionStrings__DefaultConnection");
               optionsBuilder.UseSqlServer(value); // שנה את ה-connection string לפי הצורך
          }

          protected override void OnModelCreating(ModelBuilder modelBuilder)
          {
               //           modelBuilder.Entity<DetailsOfLtinerary>()
               //               .HasKey(c => new { c.LtinerarieId, c.SiteId });

               modelBuilder.Entity<DetailsOfLtinerary>()
      .HasOne(d => d.Sites)             // כל מופע של DetailsOfLtinerary שייך ל-Site אחד
      .WithMany(s => s.detailsOfLtinerary) // לכל Site יכולים להיות כמה מופעים של DetailsOfLtinerary
      .HasForeignKey(d => d.SiteId)
      .OnDelete(DeleteBehavior.Restrict);
               base.OnModelCreating(modelBuilder);

          //      modelBuilder.Entity<DetailsOfLtinerary>()
          //  .HasOne(d => d.Ltinerary)             // כל מופע של DetailsOfLtinerary שייך ל-Site אחד
          //  .WithMany(s => s.detailsOfLtinerary) // לכל Site יכולים להיות כמה מופעים של DetailsOfLtinerary
          //  .HasForeignKey(d => d.LtinerarieId)
          //  .OnDelete(DeleteBehavior.Restrict);
          //      base.OnModelCreating(modelBuilder);


               modelBuilder.Entity<Sites>()
           .HasOne(s => s.Interests)             // כל מופע של DetailsOfLtinerary שייך ל-Site אחד
           .WithMany(d => d.sites) // לכל Site יכולים להיות כמה מופעים של DetailsOfLtinerary
           .HasForeignKey(s => s.InterestsId)
           .OnDelete(DeleteBehavior.Restrict);
               base.OnModelCreating(modelBuilder);

                modelBuilder.Entity<Sites>()
           .HasOne(s => s.Ereas)             // כל מופע של DetailsOfLtinerary שייך ל-Site אחד
           .WithMany(a => a.sites) // לכל Site יכולים להיות כמה מופעים של DetailsOfLtinerary
           .HasForeignKey(s => s.EreaId)
           .OnDelete(DeleteBehavior.Restrict);
               base.OnModelCreating(modelBuilder);

          }

          

          



     }
}

