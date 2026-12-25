import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Discover } from "./Discover";
import { credits } from "./photos";

afterEach(cleanup);

describe("Discover", () => {
  it("shows every place and event with a described photo, and nothing to ask while signed out", () => {
    render(<Discover />);

    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(10);
    expect(images.every((image) => image.getAttribute("alt"))).toBe(true);
    expect(screen.queryAllByRole("button")).toEqual([]);
  });

  it("credits every photo on the page, and the hall behind the welcome", () => {
    expect(credits).toHaveLength(11);
    expect(credits.every((credit) => credit.author && credit.source.startsWith("https://") && credit.licenceUrl.startsWith("https://"))).toBe(true);
  });
});
