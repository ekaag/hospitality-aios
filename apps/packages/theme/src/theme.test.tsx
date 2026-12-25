import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { heroCredits, Masthead, PhotoCredits } from "./index";

afterEach(cleanup);

describe("Masthead", () => {
  it("names the hotel and the app, and offers to sign out only when someone is signed in", () => {
    const signOut = vi.fn();
    const { rerender } = render(<Masthead name="Venta Pillar" area="Staff" onSignOut={signOut} />);

    expect(screen.getByRole("heading", { level: 1, name: "Venta Pillar Staff" })).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();

    rerender(<Masthead name="Venta Pillar" area="Staff" user={{ name: "Jo Okafor", role: "Worker" }} onSignOut={signOut} />);
    expect(screen.getByText("Jo Okafor (Worker)")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));
    expect(signOut).toHaveBeenCalledOnce();
  });
});

describe("PhotoCredits", () => {
  it("names each photo's author and links its source and licence", () => {
    render(<PhotoCredits credits={[heroCredits["venta-pillar"]]} />);

    expect(screen.getByRole("listitem").textContent).toContain("Joe Mabel");
    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([heroCredits["venta-pillar"].source, heroCredits["venta-pillar"].licenceUrl]);
  });
});
