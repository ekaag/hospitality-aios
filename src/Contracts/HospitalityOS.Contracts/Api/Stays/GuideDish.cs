using HospitalityOS.Contracts.Capabilities.Dining;
using HospitalityOS.SharedKernel.Collections;
using HospitalityOS.SharedKernel.Pricing;

namespace HospitalityOS.Contracts.Api.Stays;

/// <summary>
/// A dish or drink in the guest's guide.
/// </summary>
/// <param name="Id">The menu item.</param>
/// <param name="Name">Name.</param>
/// <param name="Description">Description.</param>
/// <param name="Price">Price; absent when none is listed.</param>
/// <param name="Category">The part of the menu it is in.</param>
/// <param name="Dietary">Dietary tags.</param>
public sealed record GuideDish(Guid Id, string Name, string? Description, Money? Price, string? Category, ValueList<DietaryTag> Dietary);
