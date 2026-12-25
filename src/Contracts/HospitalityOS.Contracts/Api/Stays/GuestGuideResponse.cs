using HospitalityOS.SharedKernel.Collections;

namespace HospitalityOS.Contracts.Api.Stays;

/// <summary>
/// The guest's hotel, place by place, as its records describe it today.
/// </summary>
/// <param name="LocalNow">The hotel's local time.</param>
/// <param name="Places">Its amenities, then its restaurants and bars, each by name.</param>
/// <param name="Events">What is on now and next, earliest first.</param>
public sealed record GuestGuideResponse(DateTime LocalNow, ValueList<GuidePlace> Places, ValueList<GuideEvent> Events);
