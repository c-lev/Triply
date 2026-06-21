using System.Net;
using System.Net.Http.Json;
using Microsoft.Extensions.DependencyInjection;
using Server.Data;
using Server.Model;
using Xunit;

public class SiteControllerTests : IClassFixture<TestAppFactory>
{
    private readonly HttpClient _client;
    private readonly TestAppFactory _factory;

    public SiteControllerTests(TestAppFactory factory)
    {
        _factory = factory;
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task CreateSite_ReturnsOk_WithRealData()
    {
        Guid interestId;
        Guid areaId;

        // 🔹 1. יצירת נתוני בסיס בתוך אותו DB של ה־factory
        using (var scope = _factory.Services.CreateScope())
        {
            var db = scope.ServiceProvider.GetRequiredService<AllTables>();

            var interest = new Interests
            {
                Id = Guid.NewGuid(),
                InterestsName = "Hiking"
            };

            var area = new Erea
            {
                Id = Guid.NewGuid(),
                EreaName = "South"
            };

            db.interests.Add(interest);
            db.ereas.Add(area);
            await db.SaveChangesAsync();

            interestId = interest.Id;
            areaId = area.Id;
        }

        // 🔹 2. שימוש בנתונים אמיתיים
        var site = new
        {
            siteName = "Dead Sea",
            x = 1,
            y = 2,
            interestsId = interestId,
            ereaId = areaId,
            stayTime = 3,
            openingHours = 8,
            closingTime = 18
        };

        var response = await _client.PostAsJsonAsync("/api/Site", site);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task GetSites_ReturnsOk()
    {
        var response = await _client.GetAsync("/api/Site");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }
}