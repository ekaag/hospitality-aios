using HospitalityOS.SharedKernel.Collections;

namespace HospitalityOS.Contracts.Api.Stays;

/// <summary>
/// A menu in the guest's guide.
/// </summary>
/// <param name="Id">The menu.</param>
/// <param name="Name">Name.</param>
/// <param name="Description">Description, such as when it is served.</param>
/// <param name="Dishes">The dishes available now, in menu order.</param>
public sealed record GuideMenu(Guid Id, string Name, string? Description, ValueList<GuideDish> Dishes);
