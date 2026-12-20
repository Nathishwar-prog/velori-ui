import { test, expect } from "@playwright/test";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
test("packed SSR hydration, keyboard, scoped themes, contrast and layouts", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Details make the difference.",
  );
  await page.getByRole("button", { name: "Open dialog", exact: true }).click();
  await expect(page.getByLabel("Workspace name")).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(
    page.getByRole("button", { name: "Done", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Open dialog", exact: true }),
  ).toBeFocused();
  await page.getByRole("button", { name: "More actions" }).focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("menuitem", { name: "Rename project" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  const location = page.getByRole("combobox", {
    name: "Location",
    exact: true,
  });
  await location.click();
  await location.pressSequentially("Sal");
  await expect(
    page.getByRole("option", { name: "Salem", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(location).toHaveValue("Salem");
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  for (const theme of ["light", "dark"]) {
    await page.getByLabel("Gallery theme").selectOption(theme);
    // Theme changes also transition button colors; audit the settled palette.
    await expect
      .poll(() =>
        page
          .getByRole("button", { name: "Ghost", exact: true })
          .evaluate((el) => getComputedStyle(el).color),
      )
      .toBe(theme === "dark" ? "rgb(245, 244, 247)" : "rgb(24, 25, 27)");
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      await expect(page.locator("body")).toHaveJSProperty("scrollWidth", width);
      const violations = await page.evaluate(async () => {
        const result = await (
          window as unknown as {
            axe: {
              run: () => Promise<{
                violations: {
                  id: string;
                  nodes: { target: string[]; failureSummary: string }[];
                }[];
              }>;
            };
          }
        ).axe.run();
        return result.violations;
      });
      expect(violations).toEqual([]);
      await page.screenshot({
        path: `test-results/gallery-${theme}-${width}.png`,
        fullPage: true,
      });
    }
  }
  await page.getByLabel("Preview theme").selectOption("light");
  expect(
    await page
      .getByRole("button", { name: "Preview button" })
      .evaluate((el) => getComputedStyle(el).backgroundColor),
  ).toBe("rgb(112, 87, 232)");
  expect(errors).toEqual([]);
});
test("reduced motion and forced colors preserve controls", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await page.goto("/");
  expect(
    await page
      .locator('.vl-border-beam[data-animated="true"]')
      .evaluate((el) => getComputedStyle(el, "::after").animationName),
  ).toBe("none");
  await page.getByRole("button", { name: "Open dialog", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.screenshot({ path: "test-results/forced-colors.png" });
});

test("commands, confirmation, scoped popup and reorder preserve focus", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Gallery theme").selectOption("dark");
  await page
    .getByRole("button", { name: "Open commands", exact: true })
    .click();
  await expect(
    page.getByRole("combobox", { name: "Search commands" }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Close", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Open commands", exact: true }),
  ).toBeFocused();
  await page
    .getByRole("button", { name: "Delete project", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Cancel", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Delete project", exact: true }),
  ).toBeFocused();
  const location = page.getByRole("combobox", {
    name: "Location",
    exact: true,
  });
  await location.click();
  await location.pressSequentially("Sal");
  await expect(
    page.getByRole("option", { name: "Salem", exact: true }),
  ).toBeVisible();
  expect(
    await page
      .locator(".vl-combobox-popup")
      .evaluate((el) => getComputedStyle(el).backgroundColor),
  ).toBe("rgb(27, 28, 32)");
  await page.keyboard.press("Escape");
  const item = page.locator(".vl-animated-list button").first();
  await item.focus();
  const name = await item.innerText();
  await page
    .getByRole("button", { name: "Reverse list" })
    .evaluate((button: HTMLButtonElement) => button.click());
  await expect(page.getByRole("button", { name, exact: true })).toBeFocused();
});
