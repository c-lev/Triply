using System.Net;
using System.Net.Http.Json;
using Microsoft.Extensions.DependencyInjection;
using Server.Data;
using Server.Model;
using Xunit;

public class DetailsOfItineraryTests : IClassFixture<TestAppFactory>
{
    private readonly HttpClient _client;
    private readonly TestAppFactory _factory;

    public DetailsOfItineraryTests(TestAppFactory factory)
    {
        _factory = factory;
        _client = factory.CreateClient();
    }

   [Fact]
public async Task Create_Then_Get_DetailsOfLtinerary_ReturnsOk()
{
    Guid itineraryId = Guid.NewGuid();
    Guid siteId = Guid.NewGuid();

    using (var scope = _factory.Services.CreateScope())
    {
        var db = scope.ServiceProvider.GetRequiredService<AllTables>();

        db.ltineraries.Add(new Ltinerary
        {
            Id = itineraryId,
            UsersId = Guid.NewGuid(),
            DateTime = DateTime.Now
        });

        db.sites.Add(new Sites
        {
            Id = siteId,
            SiteName = "Test Site",
            X = 1,
            Y = 2,
            InterestsId = Guid.NewGuid(),
            EreaId = Guid.NewGuid(),
            stayTime = 1,
            openingHours = 8,
            closingTime = 18,
            enabled = true,
            descriptionNoEnabked = "",
            dateNoEnabked = DateTime.Now
        });

        await db.SaveChangesAsync();
    }

  var dto = new DetailsOfLtineraryDBO
{
    Time = 1,
    Place = 2,
    LtineraryId = itineraryId,
    SiteId = siteId
};

    // POST
    var postResponse = await _client.PostAsJsonAsync("/api/DetailsOfItinerary", dto);
    Assert.Equal(HttpStatusCode.OK, postResponse.StatusCode);

    // GET עם ID אמיתי
    var getResponse = await _client.GetAsync($"/api/DetailsOfItinerary/{itineraryId}");

    Assert.Equal(HttpStatusCode.OK, getResponse.StatusCode);
}
}