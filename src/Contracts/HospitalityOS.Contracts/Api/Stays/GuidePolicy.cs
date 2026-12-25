namespace HospitalityOS.Contracts.Api.Stays;

/// <summary>
/// A rule for a place in the guest's guide.
/// </summary>
/// <param name="Title">Title.</param>
/// <param name="Content">The rule, as the hotel words it.</param>
public sealed record GuidePolicy(string Title, string Content);
