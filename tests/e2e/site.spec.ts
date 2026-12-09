// Every theme × every page at phone and desktop width, plus the single-page navigation and the contact pop-up.
import { expect, test, type Page } from "@playwright/test";
import fs from "node:fs";

const themes: string[] = JSON.parse(fs.readFileSync("content/site.json", "utf8")).enabledThemes;
const PAGES = ["/", "/projects", "/projects/plan-compare", "/themes"];

/** Pin the theme for this browser session (the pre-paint script reads it), and collect console errors. */
async function open(page: Page, theme: string, path: string, motion: "full" | "calm" = "calm") {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript((look) => sessionStorage.setItem("look", look), JSON.stringify({ theme, pal: 0, nav: "auto", motion, cursor: true }));
  await page.goto(path);
  await expect(page.locator("html")).not.toHaveClass(/pending/);
  await expect(page.locator(`html[data-theme="${theme}"]`)).toBeVisible();
  await page.waitForFunction(() => getComputedStyle(document.body).opacity === "1");
  return errors;
}

/** The nav link for a section, in whichever nav style is showing (opening the menu if it is behind the burger). */
async function navLink(page: Page, name: string) {
  const inBar = page.locator(".links a", { hasText: name });
  if (await inBar.isVisible()) return inBar;
  await page.locator(".burger").click();
  return page.locator(".omenu a", { hasText: name });
}

for (const theme of themes) {
  test.describe(theme, () => {
    for (const path of PAGES) {
      test(`${path} loads cleanly`, async ({ page }, info) => {
        const errors = await open(page, theme, path);
        await expect(page.locator("h1")).toHaveCount(1);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        expect(overflow, "horizontal scroll").toBeLessThanOrEqual(0);
        if (path === "/") await page.screenshot({ path: `tests/e2e/screenshots/${theme}-${info.project.name}.png`, fullPage: true });
        expect(errors).toEqual([]);
      });
    }

    test("nav scrolls each section under the bar and the scroll spy follows", async ({ page }) => {
      await open(page, theme, "/");
      for (const id of ["about", "experience", "skills"]) {
        const link = await navLink(page, id[0].toUpperCase() + id.slice(1));
        // Click the link directly rather than by pointer: a fixed dock can sit over the spot the pointer would use.
        await link.dispatchEvent("click");
        await expect(page).toHaveURL(new RegExp(`#${id}$`));
        const top = () => page.evaluate((s) => {
          const sm = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sm")) || 16;
          return Math.abs(document.getElementById(s)!.getBoundingClientRect().top - sm);
        }, id);
        await expect.poll(top).toBeLessThanOrEqual(2);
      }
      // Put Experience in the middle of the screen: its nav item becomes current.
      await page.evaluate(() => {
        const r = document.getElementById("experience")!.getBoundingClientRect();
        window.scrollBy(0, r.top + 40 - innerHeight / 2);
      });
      await expect(page.locator('.links a[aria-current="true"]')).toHaveText(/Experience/);
    });

    test("navigation stays on screen while scrolling", async ({ page }) => {
      await open(page, theme, "/");
      await page.evaluate(() => scrollTo(0, 2000));
      const visible = await page.evaluate(() =>
        [...document.querySelectorAll(".bar, .links")].some((e) => {
          const r = e.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && r.top >= -1 && r.bottom <= innerHeight + 1;
        }),
      );
      expect(visible, "a nav bar, rail or dock is on screen").toBe(true);
    });

    test("arriving from /projects at /#experience lands on Experience", async ({ page }) => {
      await open(page, theme, "/projects");
      await expect(page.locator('.links a[aria-current="page"]')).toHaveText(/Projects/);
      const link = await navLink(page, "Experience");
      await link.click();
      await expect(page).toHaveURL(/\/#experience$/);
      await expect.poll(() => page.evaluate(() => Math.abs(document.getElementById("experience")!.getBoundingClientRect().top - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sm")) || 16)))).toBeLessThanOrEqual(2);
    });

    test("contact pop-up", async ({ page }) => {
      await open(page, theme, "/");
      const dialog = page.getByRole("dialog", { name: /.+/ }).filter({ has: page.locator("#cm-form") });

      // Opens from the nav without changing the URL; focus lands on Name.
      const before = page.url();
      const contact = await navLink(page, "Contact");
      await contact.click();
      await expect(dialog).toBeVisible();
      await expect(page.locator("#cm-name")).toBeFocused();
      expect(page.url()).toBe(before);

      // An empty submit shows three errors, tied to their fields.
      await dialog.getByRole("button", { name: "Send message" }).click();
      for (const f of ["name", "email", "message"]) await expect(page.locator(`#cm-${f}-e`)).not.toBeEmpty();
      await expect(page.locator("#cm-name")).toHaveAttribute("aria-invalid", "true");

      // Escape closes it and focus returns to what opened it (the "Get in touch" button this time).
      await page.keyboard.press("Escape");
      const getInTouch = page.locator(".band .btn");
      await getInTouch.scrollIntoViewIfNeeded();
      await getInTouch.click();
      await expect(dialog).toBeVisible();
      await expect(page.locator("#cm-name")).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(getInTouch).toBeFocused();
    });

    test("/#contact opens the pop-up on load and resets the hash", async ({ page }) => {
      await open(page, theme, "/#contact");
      await expect(page.locator("#cm-form")).toBeVisible();
      await expect(page).toHaveURL(/#home$/);
    });
  });
}

test("page transition runs and lands on the new page with full motion", async ({ page }) => {
  const errors = await open(page, "studio", "/", "full");
  await page.getByRole("link", { name: "View projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.locator("h1")).toHaveText(/Projects/);
  await expect(page.locator(".tr")).toBeHidden({ timeout: 3000 });
  expect(errors).toEqual([]);
});

test("picking a theme lands on the home page; picking colours stays put", async ({ page }) => {
  await open(page, "studio", "/themes");
  await page.getByRole("button", { name: "Studio, Ink colours" }).click();
  await expect(page.locator('html[data-palette="1"]')).toBeVisible();
  await expect(page).toHaveURL(/\/themes$/);

  await page.locator(".thc").filter({ has: page.getByRole("heading", { name: "Console", exact: true }) }).getByRole("button", { name: "Use this theme" }).click();
  await expect(page).toHaveURL(/:\d+\/$/);
  await expect(page.locator('html[data-theme="console"]')).toBeVisible();

  // The switcher pill does the same from any other page.
  await page.goto("/projects");
  await page.getByRole("button", { name: "Next theme" }).click();
  await expect(page).toHaveURL(/:\d+\/$/);
});

// The test server has no email keys, so a valid message must reach the server and come back as "not sent".
test("a valid message goes to the server and never shows 'sent' when sending fails", async ({ page }) => {
  await open(page, "studio", "/#contact");
  await page.fill("#cm-name", "Asha Rao");
  await page.fill("#cm-email", "asha@example.com");
  await page.fill("#cm-msg", "Hello, I would like to talk about a project.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.locator(".cm-status.warn")).toHaveText(/couldn’t/);
  await expect(page.locator(".cm-done")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Send message" })).toBeEnabled();
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("Contact links to the inline form, which posts and lands on /thanks", async ({ page }) => {
    await page.goto("/");
    await page.locator(".links").getByRole("link", { name: "Contact" }).click();
    await expect(page.locator("#cm-form")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), "horizontal scroll").toBeLessThanOrEqual(0);
    await page.fill("#cm-name", "Asha Rao");
    await page.fill("#cm-email", "asha@example.com");
    await page.fill("#cm-msg", "Hello, I would like to talk about a project.");
    await page.screenshot({ path: `tests/e2e/screenshots/no-js-form-${test.info().project.name}.png` });
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page).toHaveURL(/\/thanks\?error=failed/);
    await expect(page.locator("h1")).toHaveText("Message not sent");
  });
});
