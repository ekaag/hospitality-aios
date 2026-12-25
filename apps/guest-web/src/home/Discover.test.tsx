import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Discover } from "./Discover";
import { HomeCredits } from "./HomeCredits";

afterEach(cleanup);

describe.each([
  ["Venta Pillar", 10, "Harbour Grill"],
  ["Mysore Grand", 9, "Chamundi Terrace"],
])("the home page of %s", (hotel, photos, restaurant) => {
  it("shows its own places and events, each with a described photo, and nothing to ask while signed out", () => {
    render(<Discover hotel={hotel} />);

    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(photos);
    expect(images.every((image) => image.getAttribute("alt"))).toBe(true);
    expect(screen.getByRole("heading", { name: restaurant })).toBeTruthy();
    expect(screen.queryAllByRole("button")).toEqual([]);
  });

  it("credits every photo on the page, and the hall behind the welcome", () => {
    render(<HomeCredits hotel={hotel} />);

    expect(screen.getAllByRole("listitem")).toHaveLength(photos + 1);
    expect(screen.getAllByRole("link").every((link) => link.getAttribute("href")?.startsWith("https://"))).toBe(true);
  });
});

it("shows no other hotel's places for a hotel without a home page", () => {
  render(<Discover hotel="Harbour Inn" />);

  expect(screen.queryAllByRole("img")).toEqual([]);
});
