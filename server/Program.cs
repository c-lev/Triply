using Server.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

var isTesting = builder.Environment.IsEnvironment("Testing");

builder.Services.AddDbContext<AllTables>(options =>
{
    if (isTesting)
    {
        options.UseInMemoryDatabase("TestDb");
    }
    else
    {
        options.UseSqlServer(
            builder.Configuration.GetConnectionString("DefaultConnection"));
    }
});

// =========================
// SERVICES
// =========================
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddOpenApi();

// =========================
// CORS
// =========================
builder.Services.AddCors(options =>
{
    options.AddPolicy("ClientPolicy", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// =========================
// SEEDER רק לא טסטים
// =========================
if (!app.Environment.IsEnvironment("Testing"))
{
    using var scope = app.Services.CreateScope();
    var context = scope.ServiceProvider.GetRequiredService<AllTables>();
    await context.Database.MigrateAsync();
    var basePath = AppDomain.CurrentDomain.BaseDirectory;

    await new EreaSeeder(context)
        .SeedFromCsv(Path.Combine(basePath, "data", "text", "erea.csv"));

    await new InterestsSeeder(context)
        .SeedFromCsv(Path.Combine(basePath, "data", "text", "interests.csv"));

    await new TypeSeeder(context)
        .SeedFromCsv(Path.Combine(basePath, "data", "text", "type.csv"));
}
// using (var scope = app.Services.CreateAsyncScope())
// {
//     var db=scope.ServiceProvider.GetRequiredService<TaskDbContext>();
//     db.Database.Migrate();

// }
// if (app.Environment.IsDevelopment())
// {
//     app.MapOpenApi();
// }

// =========================
// PIPELINE
// =========================
app.UseCors("ClientPolicy");
// if (app.Environment.IsDevelopment())
{
app.UseSwagger();
app.UseSwaggerUI();
}
app.MapControllers();

app.Run();

//public partial class Program { }