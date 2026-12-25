import { act, cleanup, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HotelPicker } from "./HotelPicker";
import { lookOf } from "./hotels";
import { useChosenHotel } from "./useChosenHotel";
import { useHotelLook } from "./useHotelLook";

const hotels = [
  { id: "m", name: "Mysore Grand" },
  { id: "v", name: "Venta Pillar" },
];

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("lookOf", () => {
  it("gives each hotel with a look its own, and any other the Venta Pillar's", () => {
    expect(lookOf("Mysore Grand")).toBe("mysore-grand");
    expect(lookOf("Venta Pillar")).toBe("venta-pillar");
    expect(lookOf("Harbour Inn")).toBe("venta-pillar");
    expect(lookOf(undefined)).toBe("venta-pillar");
  });
});

describe("HotelPicker", () => {
  it("offers the hotels by name and says which was chosen", () => {
    const choose = vi.fn();
    render(<HotelPicker hotels={hotels} value="v" onChange={choose} />);

    const picker = screen.getByRole("combobox", { name: "Hotel" });
    expect([...picker.querySelectorAll("option")].map((option) => option.textContent)).toEqual(["Mysore Grand", "Venta Pillar"]);

    fireEvent.change(picker, { target: { value: "m" } });
    expect(choose).toHaveBeenCalledWith("m");
  });
});

describe("useChosenHotel", () => {
  it("starts with the Venta Pillar, and remembers a choice on this device", () => {
    const { result } = renderHook(() => useChosenHotel("staff-web", hotels));
    expect(result.current[0]).toBe("v");

    act(() => result.current[1]("m"));
    expect(result.current[0]).toBe("m");

    const again = renderHook(() => useChosenHotel("staff-web", hotels));
    expect(again.result.current[0]).toBe("m");
  });

  it("forgets a remembered hotel that is no longer one of them", () => {
    localStorage.setItem("hospitalityos.admin-web.hotel", "gone");

    const { result } = renderHook(() => useChosenHotel("admin-web", hotels));

    expect(result.current[0]).toBe("v");
  });
});

describe("useHotelLook", () => {
  it("dresses the page in the hotel's palette while shown", () => {
    const shown = renderHook(() => useHotelLook("mysore-grand"));
    expect(document.documentElement.dataset.hotel).toBe("mysore-grand");

    shown.unmount();
    expect(document.documentElement.dataset.hotel).toBeUndefined();
  });
});
