using HospitalityOS.Contracts;
using HospitalityOS.Contracts.Api.Stays;
using HospitalityOS.Contracts.Capabilities;
using HospitalityOS.Domain.Activities.PropertyEvents;
using HospitalityOS.Domain.Dining.Menus;
using HospitalityOS.Domain.Dining.Restaurants;
using HospitalityOS.Domain.Properties.Amenities;
using HospitalityOS.Domain.Properties.Hours;
using HospitalityOS.Domain.Properties.Policies;
using HospitalityOS.Domain.Properties.Properties;
using HospitalityOS.Domain.Properties.Spaces;
using HospitalityOS.SharedKernel.Collections;
using HospitalityOS.SharedKernel.Ids;
using ContractDietaryTag = HospitalityOS.Contracts.Capabilities.Dining.DietaryTag;
using SubjectKind = HospitalityOS.Domain.Properties.Shared.SubjectKind;

namespace HospitalityOS.Api.Stays;

/// <summary>
/// Reads a hotel's guide from the same records the concierge answers from, so the page and the chat agree. Scoped.
/// </summary>
internal sealed class HotelGuide(
    IAmenityRepository amenities,
    IRestaurantRepository restaurants,
    IMenuRepository menus,
    ISpaceRepository spaces,
    IOperatingHoursRepository operatingHours,
    IPolicyRepository policies,
    IPropertyEventRepository propertyEvents,
    TimeProvider timeProvider)
{
    public async Task<GuestGuideResponse> ReadAsync(Property property, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(property);

        // The time zone ID was validated when the property was saved.
        TimeZoneInfo timeZone = TimeZoneInfo.FindSystemTimeZoneById(property.Details.TimeZoneId);
        DateTimeOffset now = timeProvider.GetUtcNow();
        DateTime localNow = TimeZoneInfo.ConvertTime(now, timeZone).DateTime;
        DateOnly today = DateOnly.FromDateTime(localNow);

        IReadOnlyList<Amenity> allAmenities = await amenities.ListForPropertyAsync(property.Id, cancellationToken).ConfigureAwait(false);
        IReadOnlyList<Restaurant> allRestaurants = await restaurants.ListForPropertyAsync(property.Id, cancellationToken).ConfigureAwait(false);
        IReadOnlyList<Menu> allMenus = await menus.ListForPropertyAsync(property.Id, cancellationToken).ConfigureAwait(false);
        IReadOnlyList<OperatingHours> allHours = await operatingHours.ListForPropertyAsync(property.Id, cancellationToken).ConfigureAwait(false);
        IReadOnlyList<Policy> activePolicies = await policies.ListActiveForPropertyAsync(property.Id, cancellationToken).ConfigureAwait(false);
        IReadOnlyList<PropertyEvent> scheduled = await propertyEvents.ListScheduledEndingAfterAsync(property.Id, localNow, cancellationToken).ConfigureAwait(false);
        Dictionary<SpaceId, Space> spacesById = (await spaces.ListForPropertyAsync(property.Id, cancellationToken).ConfigureAwait(false)).ToDictionary(space => space.Id);

        IEnumerable<GuidePlace> places = allAmenities
            .OrderBy(amenity => amenity.Details.Name, StringComparer.OrdinalIgnoreCase)
            .Select(amenity => Place(SubjectKind.Amenity, amenity.Id.Value, amenity.Details.Name, amenity.Details.Description, amenity.LocationSpaceId, []))
            .Concat(allRestaurants
                .OrderBy(restaurant => restaurant.Details.Name, StringComparer.OrdinalIgnoreCase)
                .Select(restaurant => Place(
                    SubjectKind.Restaurant,
                    restaurant.Id.Value,
                    restaurant.Details.Name,
                    restaurant.Details.Description,
                    restaurant.Details.LocationSpaceId,
                    allMenus.Where(menu => menu.RestaurantId == restaurant.Id).OrderBy(menu => menu.Details.Name, StringComparer.OrdinalIgnoreCase).Select(MenuOf))));

        IReadOnlyList<PropertyEvent> upcoming = PropertyEvent.SelectUpcoming(scheduled, now, timeZone, new PropertyEventFilter(localNow, null, null, null));

        return new GuestGuideResponse(localNow, ValueList.From(places), ValueList.From(upcoming.Select(EventOf)));

        GuidePlace Place(SubjectKind kind, Guid id, string name, string? description, SpaceId? location, IEnumerable<GuideMenu> placeMenus)
        {
            Space? space = location is { } at ? spacesById.GetValueOrDefault(at) : null;
            OperatingHours? hours = allHours.FirstOrDefault(candidate => candidate.Subject.Kind == kind && candidate.Subject.Id == id);
            IEnumerable<GuidePolicy> rules = activePolicies
                .Where(policy => policy.IsInEffectOn(today) && policy.Details.AppliesTo is { } subject && subject.Kind == kind && subject.Id == id)
                .OrderBy(policy => policy.Details.Title, StringComparer.OrdinalIgnoreCase)
                .Select(policy => new GuidePolicy(policy.Details.Title, policy.Details.Content));

            return new GuidePlace(id, name, description, space?.Details.Name, space?.Details.Directions, hours is null ? null : HoursOf(hours), ValueList.From(rules), ValueList.From(placeMenus));
        }

        GuideHours HoursOf(OperatingHours hours)
        {
            HoursForDate day = hours.GetHoursFor(today);

            return new GuideHours(ValueList.From(day.Periods.Select(period => new OpeningPeriod(period.Start, period.End))), day.Note, hours.GetStatusAt(now, timeZone).IsOpen);
        }

        GuideEvent EventOf(PropertyEvent propertyEvent)
        {
            PropertyEventDetails details = propertyEvent.Details;
            string? location = details.LocationSpaceId is { } at ? spacesById.GetValueOrDefault(at)?.Details.Name : null;

            return new GuideEvent(propertyEvent.Id.Value, details.Title, details.Description, details.LocalStart, details.LocalEnd, location, details.Price, details.BookingRequired);
        }
    }

    private static GuideMenu MenuOf(Menu menu) =>
        new(
            menu.Id.Value,
            menu.Details.Name,
            menu.Details.Description,
            ValueList.From(menu.Details.Items.Where(item => item.IsAvailable).Select(item => new GuideDish(
                item.Id.Value,
                item.Name,
                item.Description,
                item.Price,
                item.Category,
                ValueList.From((item.Dietary ?? []).Select(tag => EnumMirror.To<ContractDietaryTag>(tag)))))));
}
