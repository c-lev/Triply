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
               optionsBuilder.UseSqlServer("Server=localhost, 1434;Database=First_ProjectDB;User Id=SA;Password=Mc408105302;MultipleActiveResultSets=true;TrustServerCertificate=True;"); // שנה את ה-connection string לפי הצורך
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

               modelBuilder.Entity<DetailsOfLtinerary>()
           .HasOne(d => d.Ltinerary)             // כל מופע של DetailsOfLtinerary שייך ל-Site אחד
           .WithMany(s => s.detailsOfLtinerary) // לכל Site יכולים להיות כמה מופעים של DetailsOfLtinerary
           .HasForeignKey(d => d.LtinerarieId)
           .OnDelete(DeleteBehavior.Restrict);
               base.OnModelCreating(modelBuilder);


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

               modelBuilder.Entity<StartDataBase>()
           .HasOne(s => s.Users)             // כל מופע של DetailsOfLtinerary שייך ל-Site אחד
           .WithMany(u => u.startDataBase) // לכל Site יכולים להיות כמה מופעים של DetailsOfLtinerary
           .HasForeignKey(s => s.UserId)
           .OnDelete(DeleteBehavior.Restrict);
               base.OnModelCreating(modelBuilder);

               modelBuilder.Entity<StartDataBase>()
           .HasOne(s => s.Areas)             // כל מופע של DetailsOfLtinerary שייך ל-Site אחד
           .WithMany(u => u.startDataBase) // לכל Site יכולים להיות כמה מופעים של DetailsOfLtinerary
           .HasForeignKey(e => e.AreaId)
           .OnDelete(DeleteBehavior.Restrict);
               base.OnModelCreating(modelBuilder);

               modelBuilder.Entity<StartDataBase>()
           .HasOne(s => s.Types)             // כל מופע של DetailsOfLtinerary שייך ל-Site אחד
           .WithMany(t => t.startDataBase) // לכל Site יכולים להיות כמה מופעים של DetailsOfLtinerary
           .HasForeignKey(e => e.TypeId)
           .OnDelete(DeleteBehavior.Restrict);
               base.OnModelCreating(modelBuilder);

                modelBuilder.Entity<StartDataBase>()
           .HasOne(s => s.Interests)             // כל מופע של DetailsOfLtinerary שייך ל-Site אחד
           .WithMany(i => i.startDataBases) // לכל Site יכולים להיות כמה מופעים של DetailsOfLtinerary
           .HasForeignKey(e => e.InterestsId)
           .OnDelete(DeleteBehavior.Restrict);
               base.OnModelCreating(modelBuilder);
          }

          

          



     }
}

