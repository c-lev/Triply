

using Server.Data;
using Microsoft.EntityFrameworkCore;
var builder = WebApplication.CreateBuilder(args);

Console.WriteLine("PROGRAM START");
builder.Services.AddDbContext<AllTables>(options=>
options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddOpenApi();

builder.Services.AddCors(options =>
{
    options.AddPolicy("ClientPolicy",
        policy =>
        {
            policy
                .WithOrigins("http://localhost:5173") // ❌ כאן צריך לשים את הכתובת של ה-Frontend שלך
                .AllowAnyHeader()
                .AllowAnyMethod();
        });
});


var app = builder.Build();



using (var scope = app.Services.CreateScope())
{
    Console.WriteLine("'server is up'");
    var dbContext = scope.ServiceProvider.GetRequiredService<AllTables>();

    dbContext.Database.Migrate();
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI();
    app.UseSwaggerUI(c=>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Music API V1");
        c.RoutePrefix = string.Empty; 
    });
}

// app.UseHttpsRedirection();//ruturn to healeted
app.UseAuthentication();
app.UseAuthorization();

app.UseCors("ClientPolicy");


// חשוב גם זה בדרך כלל בפרויקטים אמיתיים
app.MapControllers();
using (var scope = app.Services.CreateScope())
{
    try{
    var context = scope.ServiceProvider.GetRequiredService<AllTables>();
    var seeder1 = new EreaSeeder(context);
    var seeder2 = new InterestsSeeder(context);
    var seeder3 = new TypeSeeder(context);

    string filePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "data","text", "erea.csv");
    await seeder1.SeedFromCsv(filePath);

    filePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "data","text", "interests.csv");
    await seeder2.SeedFromCsv(filePath);

    filePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "data","text", "type.csv");
    await seeder3.SeedFromCsv(filePath);
    }
    catch(Exception ex)
    {
        Console.WriteLine(ex.Message);
    }
}







app.Run();
