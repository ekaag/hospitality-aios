using HospitalityOS.SharedKernel.Collections;

namespace HospitalityOS.Contracts.Api.Stays;

/// <summary>
/// An amenity, restaurant, or bar in the guest's guide.
/// </summary>
/// <param name="Id">The amenity or restaurant.</param>
/// <param name="Name">Name.</param>
/// <param name="Description">Description.</param>
/// <param name="Location">The name of the space it is in.</param>
/// <param name="Directions">How to get there.</param>
/// <param name="HoursToday">Today's hours; absent when none are recorded, which does not mean closed.</param>
/// <param name="Policies">The rules for this place in effect today.</param>
/// <param name="Menus">Its menus; none for an amenity.</param>
public sealed record GuidePlace(
    Guid Id,
    string Name,
    string? Description,
    string? Location,
    string? Directions,
    GuideHours? HoursToday,
    ValueList<GuidePolicy> Policies,
    ValueList<GuideMenu> Menus);
