import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Discover } from "./Discover";
import { HomeCredits } from "./HomeCredits";
import { homeOf } from "./homes";
import type { Guide } from "./useGuide";

afterEach(cleanup);

/** The hotel's records as the guide gives them: Saffron, open tonight, and jazz night. */
const guide: Guide = {
  localNow: "2026-12-25T18:30:00",
  places: [
    {
      id: "s",
      name: "Saffron",
      description: "Modern Indian dining.",
      location: "Saffron Dining Room",
      directions: "First floor, up the main staircase.",
      hoursToday: { periods: [{ start: "2026-12-25T18:00:00", end: "2026-12-25T23:00:00" }], note: "Christmas Day hours", isOpenNow: true },
      policies: [{ title: "Dress code at Saffron", content: "Smart casual." }],
      menus: [
        {
          id: "m",
          name: "Dinner",
          description: null,
          dishes: [
            { id: "1", name: "Mango kulfi", description: null, price: { amount: 8, currencyCode: "GBP" }, category: "Desserts", dietary: ["Vegetarian"] },
            { id: "2", name: "Paneer tikka", description: "Mint chutney.", price: { amount: 12.5, currencyCode: "GBP" }, category: "Starters", dietary: ["Vegetarian", "GlutenFree"] },
          ],
        },
      ],
    },
  ],
  events: [
    { id: "j", title: "Jazz night", description: "Free entry.", localStart: "2026-12-26T20:00:00", localEnd: "2026-12-26T23:00:00", location: "Lobby Bar", price: null, bookingRequired: false },
  ],
};

describe.each(["Venta Pillar", "Mysore Grand"])("the home page of %s", (hotel) => {
  const home = homeOf(hotel) ?? { places: [], events: [] };

  it("has places and events to show", () => {
    expect(home.places.length).toBeGreaterThan(0);
    expect(home.events.length).toBeGreaterThan(0);
  });

  it("shows every place and event with a described photo, and opens each place in full", () => {
    render(<Discover hotel={hotel} />);

    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(home.places.length + home.events.length);
    expect(images.every((image) => image.getAttribute("alt"))).toBe(true);

    for (const place of home.places) {
      fireEvent.click(screen.getByRole("button", { name: place.name }));
      const detail = screen.getByRole("dialog", { name: place.name });
      expect(within(detail).getByText(place.story)).toBeTruthy();
      // Signed out, there is no one to ask, and no hours to vouch for.
      expect(within(detail).queryByRole("button", { name: place.question })).toBeNull();
      fireEvent.click(within(detail).getByRole("button", { name: "Close" }));
      expect(screen.queryByRole("dialog")).toBeNull();
    }
  });

  it("credits every photo once, and the hall behind the welcome", () => {
    render(<HomeCredits hotel={hotel} />);

    const sources = new Set([...home.places.flatMap((place) => place.photos), ...home.events.map((event) => event.photo)].map((photo) => photo.source));
    expect(screen.getAllByRole("listitem")).toHaveLength(sources.size + 1);
    expect(screen.getAllByRole("link").every((link) => link.getAttribute("href")?.startsWith("https://"))).toBe(true);
  });
});

it("shows a place's hours, whereabouts, menu, and rules from the hotel's records, and asks about it", () => {
  const ask = vi.fn();
  render(<Discover hotel="Venta Pillar" guide={guide} onAsk={ask} />);

  fireEvent.click(screen.getByRole("button", { name: "Saffron" }));
  const detail = within(screen.getByRole("dialog", { name: "Saffron" }));

  expect(detail.getByText("18:00 to 23:00")).toBeTruthy();
  expect(detail.getByText("Christmas Day hours")).toBeTruthy();
  expect(detail.getByText("Open now")).toBeTruthy();
  expect(detail.getByText("First floor, up the main staircase.")).toBeTruthy();
  expect(detail.getByText("Smart casual.")).toBeTruthy();
  expect(detail.getAllByRole("heading", { level: 4 }).map((heading) => heading.textContent)).toEqual(["Starters", "Desserts"]);
  expect(detail.getByText("£12.50")).toBeTruthy();
  expect(detail.getByText("£8")).toBeTruthy();
  expect(detail.getByText("Vegetarian, Gluten-free")).toBeTruthy();

  fireEvent.click(detail.getByRole("button", { name: "What vegetarian dishes does Saffron have?" }));
  expect(ask).toHaveBeenCalledWith("What vegetarian dishes does Saffron have?");
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("dates an event by the hotel's clock", () => {
  render(<Discover hotel="Venta Pillar" guide={guide} />);

  expect(screen.getByText("Tomorrow, 20:00 to 23:00")).toBeTruthy();
});

it("shows no other hotel's places for a hotel without a home page", () => {
  render(<Discover hotel="Harbour Inn" />);

  expect(screen.queryAllByRole("img")).toEqual([]);
});
