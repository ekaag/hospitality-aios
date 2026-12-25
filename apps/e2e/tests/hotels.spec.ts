import { expect, test, type Page } from "@playwright/test";
import { apps } from "../playwright.config";

/**
 * The reference tenant runs two hotels, Venta Pillar and the Mysore Grand. Every app has a Hotel picker, and the
 * whole app follows the hotel chosen: its people, its records, its chat, and its look.
 */

const hotelPicker = (page: Page) => page.getByRole("combobox", { name: "Hotel" });

test("the duty manager switches from Venta Pillar to the Mysore Grand, and the choice is remembered", async ({ page }) => {
  await page.goto(apps.staff);
  await page.getByRole("button", { name: "Dana Reyes" }).click();

  await hotelPicker(page).selectOption({ label: "Venta Pillar" });
  await page.getByRole("button", { name: "Guests" }).click();
  await expect(page.getByRole("rowheader", { name: "Alex Morgan" })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-hotel", "venta-pillar");

  await hotelPicker(page).selectOption({ label: "Mysore Grand" });
  await page.getByRole("button", { name: "Guests" }).click();
  await expect(page.getByRole("rowheader", { name: "Ananya Rao" })).toBeVisible();
  await expect(page.locator(".hero-title")).toHaveText("Mysore Grand");
  await expect(page.locator("html")).toHaveAttribute("data-hotel", "mysore-grand");

  // The choice is remembered on this device.
  await page.reload();
  await expect(hotelPicker(page)).toHaveValue(await hotelPicker(page).inputValue());
  await expect(page.locator(".hero-title")).toHaveText("Mysore Grand");
});

test("before signing in, the hotel picked decides who is offered: its own people", async ({ page }) => {
  await page.goto(apps.staff);

  await hotelPicker(page).selectOption({ label: "Mysore Grand" });
  await expect(page.getByRole("button", { name: "Lakshmi Iyer" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Dana Reyes" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Sam Patel" })).toHaveCount(0);

  // A worker belongs to one hotel: choosing another signs them out, to sign in as someone there.
  await page.getByRole("button", { name: "Lakshmi Iyer" }).click();
  await expect(page.locator(".hero-title")).toHaveText("Mysore Grand");
  await hotelPicker(page).selectOption({ label: "Venta Pillar" });
  await expect(page.getByRole("button", { name: "Sam Patel" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Lakshmi Iyer" })).toHaveCount(0);
});

test("the guest switches to the Mysore Grand, and its concierge answers from the Mysore Grand's records", async ({ page }) => {
  await page.goto(apps.guest);
  await hotelPicker(page).selectOption({ label: "Venta Pillar" });
  await page.getByRole("button", { name: "Alex Morgan" }).click();
  await expect(page.locator(".hero-title")).toHaveText("Welcome to Venta Pillar");

  await hotelPicker(page).selectOption({ label: "Mysore Grand" });
  await expect(page.locator(".hero-title")).toHaveText("Welcome to Mysore Grand");
  await expect(page.locator("html")).toHaveAttribute("data-hotel", "mysore-grand");
  await expect(page.getByText("Ananya Rao")).toBeVisible();

  const replies = page.getByRole("list", { name: "Messages" }).locator('li[data-sender="Concierge"]');
  await page.getByRole("textbox", { name: "Message" }).fill("What time does the pool close?");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(replies.last()).toContainText("The courtyard pool is open daily from 06:30 to 20:00.");
});

// Not tonight's events: the demo clock, 17:00 UTC, is 22:30 in Mysuru, after they have ended.
test("each place on the Mysore Grand's home page has an answer to what it offers to ask", async ({ page }) => {
  await page.goto(apps.guest);
  await hotelPicker(page).selectOption({ label: "Mysore Grand" });
  await page.getByRole("button", { name: "Ananya Rao" }).click();

  const replies = page.getByRole("list", { name: "Messages" }).locator('li[data-sender="Concierge"]');
  let answered = 0;

  for (const [question, answer] of [
    ["What time is check-out?", "check-out is by 12:00"],
    ["What vegetarian dishes does Ambari have?", "Mysore masala dosa"],
    ["What kind of food does Chamundi Terrace serve?", "tandoor and grill"],
    ["When is the spa open?", "09:00 to 21:00"],
    ["When is the palace lit up?", "19:00 to 19:45"],
  ] as const) {
    await page.getByRole("button", { name: question }).click();
    await expect(replies).toHaveCount(++answered);
    await expect(replies.last()).toContainText(answer);
  }
});
