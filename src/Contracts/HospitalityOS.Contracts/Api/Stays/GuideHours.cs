using HospitalityOS.Contracts.Capabilities;
using HospitalityOS.SharedKernel.Collections;

namespace HospitalityOS.Contracts.Api.Stays;

/// <summary>
/// A place's hours today, in the hotel's local time.
/// </summary>
/// <param name="Periods">When it opens and closes; none when it is closed all day.</param>
/// <param name="Note">Why today differs, e.g. <c>Christmas Day hours</c>.</param>
/// <param name="IsOpenNow">Whether it is open right now.</param>
public sealed record GuideHours(ValueList<OpeningPeriod> Periods, string? Note, bool IsOpenNow);
