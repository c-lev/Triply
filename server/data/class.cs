using Microsoft.EntityFrameworkCore;
using Server.Model;

namespace Server.Data
{

public class AllTables : DbContext
{
    public AllTables(DbContextOptions<AllTables> options)
        : base(options)
    {
    }

    public DbSet<DetailsOfLtinerary> detailsOfLtineraries { get; set; }
    public DbSet<Erea> ereas { get; set; }
    public DbSet<Interests> interests { get; set; }
    public DbSet<Ltinerary> ltineraries { get; set; }
    public DbSet<Sites> sites { get; set; }
    public DbSet<Types> types { get; set; }
    public DbSet<Users> users { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<DetailsOfLtinerary>()
            .HasOne(d => d.Sites)
            .WithMany(s => s.detailsOfLtinerary)
            .HasForeignKey(d => d.SiteId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Sites>()
            .HasOne(s => s.Interests)
            .WithMany(d => d.sites)
            .HasForeignKey(s => s.InterestsId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Sites>()
            .HasOne(s => s.Ereas)
            .WithMany(a => a.sites)
            .HasForeignKey(s => s.EreaId)
            .OnDelete(DeleteBehavior.Restrict);

        base.OnModelCreating(modelBuilder);
    }
}
}

