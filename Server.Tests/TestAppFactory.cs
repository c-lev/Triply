using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Server.Data;

public class TestAppFactory : WebApplicationFactory<Program>
{
    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Testing");

        builder.ConfigureServices(services =>
        {
            // מוחקים DB אמיתי
            services.RemoveAll(typeof(DbContextOptions<AllTables>));
            services.RemoveAll(typeof(AllTables));

            // מוסיפים InMemory בלבד
            services.AddDbContext<AllTables>(options =>
            {
                options.UseInMemoryDatabase("TestDb");
            });
        });
    }
}