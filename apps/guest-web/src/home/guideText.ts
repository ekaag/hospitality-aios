import type { Schema } from "@hospitalityos/api-client";
import { timeOfDay } from "../stay/format";

/** Today's hours in a few words, such as `12:00 to 15:00 and 18:00 to 22:00`. */
export function hoursText(hours: Schema<"GuideHours">): string {
  return hours.periods.length === 0 ? "Closed today" : hours.periods.map((period) => `${timeOfDay(period.start)} to ${timeOfDay(period.end)}`).join(" and ");
}

/** A price as the hotel lists it, without pence or paise when there are none. */
export function priceText(price: Schema<"Money">): string {
  return new Intl.NumberFormat(price.currencyCode === "INR" ? "en-IN" : "en-GB", {
    style: "currency",
    currency: price.currencyCode,
    minimumFractionDigits: Number.isInteger(price.amount) ? 0 : 2,
  }).format(price.amount);
}

const dietary: Partial<Record<Schema<"DietaryTag">, string>> = {
  GlutenFree: "Gluten-free",
  DairyFree: "Dairy-free",
  NutFree: "Nut-free",
  ContainsNuts: "Contains nuts",
  ContainsShellfish: "Contains shellfish",
};

export function dietaryText(tags: readonly Schema<"DietaryTag">[]): string {
  return tags.map((tag) => dietary[tag] ?? tag).join(", ");
}

/** An event's day and times by the hotel's clock, such as `Today, 20:00 to 23:00`. */
export function whenText(event: Pick<Schema<"GuideEvent">, "localStart" | "localEnd">, localNow: string): string {
  // Both are local dates without an offset, so they are compared as calendar days, not instants.
  const day = (local: string) => Date.parse(`${local.slice(0, 10)}T00:00:00Z`);
  const away = Math.round((day(event.localStart) - day(localNow)) / 86_400_000);
  const name =
    away === 0 ? "Today" : away === 1 ? "Tomorrow" : new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(day(event.localStart));

  return `${name}, ${timeOfDay(event.localStart)} to ${timeOfDay(event.localEnd)}`;
}
