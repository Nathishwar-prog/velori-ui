import { test, expect } from "@playwright/test";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);

test("five packed themes: contrast, layout, hover, controls and scoped isolation", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const studio = page.getByTestId("studio-surface");
  for (const palette of [
    "glacier",
    "cherry",
    "aqua",
    "lavender",
    "pistachio",
  ]) {
    await page.getByLabel("Studio palette").selectOption(palette);
    for (const theme of ["light", "dark"]) {
      await page.getByLabel("Studio appearance").selectOption(theme);
      await page.setViewportSize({ width: 1440, height: 1000 });
      // A palette change transitions existing controls. Audit after animations settle.
      await studio.evaluate(async (el) => {
        await Promise.allSettled(
          el
            .getAnimations({ subtree: true })
            .filter(
              (a) => a.effect?.getComputedTiming().iterations !== Infinity,
            )
            .map((a) => a.finished),
        );
      });
      const violations = await page.evaluate(async () => {
        const w = window as unknown as {
          axe: { run: (el: Element) => Promise<{ violations: unknown[] }> };
        };
        return (
          await w.axe.run(
            document.querySelector('[data-testid="studio-surface"]')!,
          )
        ).violations;
      });
      expect(violations, `${palette}/${theme}`).toEqual([]);
      await studio.screenshot({
        path: `test-results/theme-${palette}-${theme}.png`,
      });
      await page.setViewportSize({ width: 390, height: 1000 });
      await expect(page.locator("body")).toHaveJSProperty("scrollWidth", 390);
    }
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  const sheen = studio.getByRole("button", { name: "Sheen", exact: true });
  await sheen.hover();
  await expect
    .poll(() => sheen.evaluate((e) => getComputedStyle(e).translate))
    .toBe("0px -3px");
  await sheen.focus();
  await expect(sheen).toBeFocused();
  const disabled = studio.getByRole("button", { name: "Unavailable" });
  await disabled.hover({ force: true });
  expect(await disabled.evaluate((e) => getComputedStyle(e).translate)).toBe(
    "none",
  );
  await studio.getByRole("tab", { name: "Design", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    studio.getByRole("tab", { name: "Build", exact: true }),
  ).toBeFocused();
  await page.getByLabel("Studio motion").selectOption("none");
  await sheen.hover();
  expect(await sheen.evaluate((e) => getComputedStyle(e).translate)).toBe(
    "none",
  );
  // Styling is scoped; the original outside button keeps its original violet.
  expect(
    await page
      .getByRole("button", { name: "Primary", exact: true })
      .evaluate((e) => getComputedStyle(e).backgroundColor),
  ).toBe("rgb(112, 87, 232)");
  expect(errors).toEqual([]);
});

test("system theme, reduced motion and forced colors", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByLabel("Studio appearance").selectOption("system");
  const studio = page.getByTestId("studio-surface");
  expect(
    await studio.evaluate((e) => getComputedStyle(e).backgroundColor),
  ).toBe("rgb(3, 10, 22)");
  const button = studio.getByRole("button", { name: "Sheen", exact: true });
  await button.hover();
  expect(await button.evaluate((e) => getComputedStyle(e).translate)).toBe(
    "none",
  );
  expect(
    await button.evaluate((e) => getComputedStyle(e, "::after").display),
  ).toBe("none");
  await page.emulateMedia({
    colorScheme: "light",
    reducedMotion: "reduce",
    forcedColors: "active",
  });
  expect(
    await button.evaluate((e) => getComputedStyle(e).backgroundImage),
  ).toBe("none");
  await button.focus();
  await expect(button).toBeFocused();
});

test("all existing gallery components inherit each palette in both modes", async ({
  page,
}) => {
  await page.goto("/");
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  for (const palette of [
    "glacier",
    "cherry",
    "aqua",
    "lavender",
    "pistachio",
  ]) {
    await page.getByLabel("Gallery palette").selectOption(palette);
    for (const theme of ["light", "dark"]) {
      await page.getByLabel("Gallery theme").selectOption(theme);
      await page.locator(".demo").evaluate(async (el) => {
        await Promise.allSettled(
          el
            .getAnimations({ subtree: true })
            .filter(
              (a) => a.effect?.getComputedTiming().iterations !== Infinity,
            )
            .map((a) => a.finished),
        );
      });
      const violations = await page.evaluate(async () => {
        const w = window as unknown as {
          axe: { run: () => Promise<{ violations: unknown[] }> };
        };
        return (await w.axe.run()).violations;
      });
      expect(violations, `${palette}/${theme}/whole-gallery`).toEqual([]);
    }
  }
});

test("touch input keeps targets still and spotlight inactive", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  await page.goto("http://localhost:4173/");
  const studio = page.getByTestId("studio-surface");
  const button = studio.getByRole("button", { name: "Sheen", exact: true });
  await button.tap();
  expect(await button.evaluate((e) => getComputedStyle(e).translate)).toBe(
    "none",
  );
  const spot = studio.locator(".vl-spotlight");
  await spot.tap();
  expect(
    await spot.evaluate((e) => e.style.getPropertyValue("--vl-pointer-x")),
  ).toBe("");
  expect(
    await spot.evaluate((e) => getComputedStyle(e, "::before").opacity),
  ).toBe("0");
  await studio.screenshot({ path: "test-results/theme-mobile.png" });
  await context.close();
});
