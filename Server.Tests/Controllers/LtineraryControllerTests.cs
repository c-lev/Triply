using System.Net;
using System.Net.Http.Json;
using Microsoft.Extensions.DependencyInjection;
using Server.Data;
using Server.Model;
using Xunit;

public class LtineraryControllerTests : IClassFixture<TestAppFactory>
{
    private readonly HttpClient _client;
    private readonly TestAppFactory _factory;

    public LtineraryControllerTests(TestAppFactory factory)
    {
        _factory = factory;
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task CreateLtinerary_ReturnsOk()
    {
        // Arrange
        var dto = new LtineraryDBO
        {
            DateTime = DateTime.Now,
            UsersId = Guid.NewGuid()
        };

        // Act
        var response = await _client.PostAsJsonAsync("/api/Ltinerary/Ltinerary", dto);

        // Assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task GetItineraries_ReturnsOk()
    {
        // Arrange
        var id = Guid.NewGuid();

        // Act
        var response = await _client.GetAsync($"/api/Ltinerary/{id}");

        // Assert
        Assert.True(
            response.StatusCode == HttpStatusCode.OK ||
            response.StatusCode == HttpStatusCode.NotFound
        );
    }
}