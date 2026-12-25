using HospitalityOS.SharedKernel.Pricing;

namespace HospitalityOS.Contracts.Api.Stays;

/// <summary>
/// Something on at the hotel, in the guest's guide.
/// </summary>
/// <param name="Id">The event.</param>
/// <param name="Title">Title.</param>
/// <param name="Description">Description.</param>
/// <param name="LocalStart">When it starts, in the hotel's local time.</param>
/// <param name="LocalEnd">When it ends, in the hotel's local time.</param>
/// <param name="Location">The name of the space it is in.</param>
/// <param name="Price">Price per person; absent when none is listed.</param>
/// <param name="BookingRequired">Whether it must be booked.</param>
public sealed record GuideEvent(Guid Id, string Title, string? Description, DateTime LocalStart, DateTime LocalEnd, string? Location, Money? Price, bool BookingRequired);
