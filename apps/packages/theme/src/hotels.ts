/**
 * The hotels with a look of their own (`data-hotel` in `theme.css`): the Venta Pillar in ivory and brass, and the Mysore
 * Grand in maroon and gold. Any other hotel gets the Venta Pillar's.
 */
export type HotelLook = "venta-pillar" | "mysore-grand";

/**
 * The look for a hotel, by its name.
 */
export function lookOf(name: string | undefined): HotelLook {
  return name?.trim().toLowerCase() === "mysore grand" ? "mysore-grand" : "venta-pillar";
}
