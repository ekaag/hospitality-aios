using System.Net;
using HospitalityOS.Contracts.Api.Stays;
using HospitalityOS.Contracts.Capabilities;
using HospitalityOS.SharedKernel.Ids;
using Xunit;
using Mysore = HospitalityOS.Seeding.MysoreGrand;
using Seed = HospitalityOS.Seeding.AuroraGrand;

namespace HospitalityOS.IntegrationTests.Hosts.Api;

/// <summary>
/// <c>/api/v1/stay</c>: a guest reads their own stay (which hotel, which room, and when), so the guest app shows the right
/// hotel; a token for a stay that is not active reads nothing; and the endpoint is the guest's alone.
/// </summary>
public sealed class GuestStayEndpointsTests : IAsyncDisposable
{
    private const string Route = "/api/v1/stay";
    private const string GuideRoute = Route + "/guide";

    private readonly StaffApi api = new(seedAuroraGrand: true);

    private static CancellationToken Cancellation => TestContext.Current.CancellationToken;

    public ValueTask DisposeAsync() => api.DisposeAsync();

    [Fact]
    public async Task EachGuest_ReadsTheirOwnHotelAndRoom()
    {
        using HttpClient alex = api.Guest(Seed.TenantId, new GuestStay(Seed.Alex, Seed.AlexStay, Seed.PropertyId));
        using HttpClient ananya = api.Guest(Seed.TenantId, new GuestStay(Mysore.Ananya, Mysore.AnanyaStay, Mysore.PropertyId));

        GuestStayResponse atAurora = await StaffApi.OkAsync<GuestStayResponse>(await alex.GetAsync(Route, Cancellation), Cancellation);
        GuestStayResponse atMysore = await StaffApi.OkAsync<GuestStayResponse>(await ananya.GetAsync(Route, Cancellation), Cancellation);

        Assert.Equal((Seed.AlexStay, Seed.PropertyId, "Venta Pillar", "412"), (atAurora.Id, atAurora.PropertyId, atAurora.PropertyName, atAurora.UnitNumber));
        Assert.Equal((Mysore.AnanyaStay, Mysore.PropertyId, "Mysore Grand", "210"), (atMysore.Id, atMysore.PropertyId, atMysore.PropertyName, atMysore.UnitNumber));
        Assert.Equal(2, atMysore.Departure.DayNumber - atMysore.Arrival.DayNumber);
    }

    [Fact]
    public async Task TheGuide_DescribesEachPlaceFromTheHotelsRecords()
    {
        using HttpClient alex = api.Guest(Seed.TenantId, new GuestStay(Seed.Alex, Seed.AlexStay, Seed.PropertyId));

        GuestGuideResponse guide = await StaffApi.OkAsync<GuestGuideResponse>(await alex.GetAsync(GuideRoute, Cancellation), Cancellation);

        // 27 October 2026, 09:30 in London: the pool is open, and Harbour Grill opens for lunch.
        DateTime today = new(2026, 10, 27);
        GuidePlace pool = Assert.Single(guide.Places, place => place.Id == Seed.Pool);
        Assert.Equal(("Pool Hall", "Turn right out of the lifts on LG.", true), (pool.Location, pool.Directions, pool.HoursToday?.IsOpenNow));
        Assert.Equal([new OpeningPeriod(today.AddHours(7), today.AddHours(22))], pool.HoursToday!.Periods);
        Assert.Equal(["Children in the pool"], pool.Policies.Select(policy => policy.Title));
        Assert.Empty(pool.Menus);

        GuidePlace grill = Assert.Single(guide.Places, place => place.Id == Seed.HarbourGrill);
        Assert.False(grill.HoursToday!.IsOpenNow);
        Assert.Equal(["Dinner", "Lunch"], grill.Menus.Select(menu => menu.Name));
        GuideDish fish = Assert.Single(grill.Menus[1].Dishes, dish => dish.Id == Seed.FishAndChips);
        Assert.Equal(("Fish and chips", 21m, "GBP"), (fish.Name, fish.Price?.Amount, fish.Price?.CurrencyCode));

        Assert.Equal((Seed.WineTasting, "Lobby Bar", true), (guide.Events[0].Id, guide.Events[0].Location, guide.Events[0].BookingRequired));
    }

    [Fact]
    public async Task EachPlaceInTheGuide_HasADescription_ALocation_AndHours_AndEachRestaurantAMenu()
    {
        using HttpClient alex = api.Guest(Seed.TenantId, new GuestStay(Seed.Alex, Seed.AlexStay, Seed.PropertyId));
        using HttpClient ananya = api.Guest(Seed.TenantId, new GuestStay(Mysore.Ananya, Mysore.AnanyaStay, Mysore.PropertyId));

        foreach ((HttpClient guest, int amenities, int restaurants) in new[] { (alex, 6, 5), (ananya, 5, 4) })
        {
            GuestGuideResponse guide = await StaffApi.OkAsync<GuestGuideResponse>(await guest.GetAsync(GuideRoute, Cancellation), Cancellation);

            Assert.Equal(amenities + restaurants, guide.Places.Count);
            Assert.All(guide.Places, place => Assert.True(place is { Description: not null, Location: not null, HoursToday.Periods.Count: > 0 }, place.Name));
            Assert.Equal(restaurants, guide.Places.Count(place => place.Menus.Count > 0));
        }
    }

    [Fact]
    public async Task AStayThatIsNotActive_ReadsNothing()
    {
        using HttpClient stranger = api.Guest(Seed.TenantId, new GuestStay(new GuestId(Guid.NewGuid()), new StayContextId(Guid.NewGuid()), Seed.PropertyId));

        Assert.Equal((HttpStatusCode.Forbidden, "guest.stay_not_active"), await StaffApi.ProblemAsync(await stranger.GetAsync(Route, Cancellation), Cancellation));
        Assert.Equal((HttpStatusCode.Forbidden, "guest.stay_not_active"), await StaffApi.ProblemAsync(await stranger.GetAsync(GuideRoute, Cancellation), Cancellation));
    }

    [Fact]
    public async Task OnlyGuests_ReadTheirStay()
    {
        using HttpClient manager = api.Staff(Seed.TenantId, "Manager");
        using HttpClient anonymous = api.Client();

        Assert.Equal(HttpStatusCode.Forbidden, (await manager.GetAsync(Route, Cancellation)).StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized, (await anonymous.GetAsync(Route, Cancellation)).StatusCode);
        Assert.Equal(HttpStatusCode.Forbidden, (await manager.GetAsync(GuideRoute, Cancellation)).StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized, (await anonymous.GetAsync(GuideRoute, Cancellation)).StatusCode);
    }
}
