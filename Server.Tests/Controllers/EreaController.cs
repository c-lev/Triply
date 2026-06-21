using System.Net;
using System.Net.Http.Json;
using Microsoft.Extensions.DependencyInjection;
using Server.Data;
using Server.Model;
using Xunit;

public class EreaControllerTests : IClassFixture<TestAppFactory>
{
    private readonly HttpClient _client;
    private readonly TestAppFactory _factory;

    public EreaControllerTests(TestAppFactory factory)
    {
        _factory = factory;
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task GetEreaId_ReturnsOk_WhenExists()
    {
        // Arrange
        using (var scope = _factory.Services.CreateScope())
        {
            var db = scope.ServiceProvider.GetRequiredService<AllTables>();

            db.ereas.Add(new Erea
            {
                Id = Guid.NewGuid(),
                EreaName = "South"
            });

            await db.SaveChangesAsync();
        }

        // Act
        var response = await _client.GetAsync("/api/Erea/name?name=South");

        // Assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task GetEreaId_ReturnsNotFound_WhenMissing()
    {
        // Act
        var response = await _client.GetAsync("/api/Erea/name?name=DoesNotExist");

        // Assert
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}