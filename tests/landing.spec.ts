import { expect, test } from "@playwright/test";

const locales = ["en", "ar", "de", "es", "fr", "hi", "ja", "ko", "pt", "ru", "th", "zh", "zh-TW"];
const publicOrigin = "https://www.openlegion.ai";

test.describe("Localized product routes", () => {
  test.use({ javaScriptEnabled: false });

  for (const locale of locales) {
    test(`both products are discoverable in ${locale} without JavaScript`, async ({ page }) => {
      for (const path of ["", "/app", "/platform"]) {
        const url = `/${locale}${path}`;
        await page.goto(url);
        await expect(page.locator("html")).toHaveAttribute("lang", locale);
        await expect(page.locator("main h1")).toHaveCount(1);
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", publicOrigin + url);
        const alternates = await page.locator("link[hreflang]").evaluateAll((links) =>
          Object.fromEntries(links.map((link) => [link.getAttribute("hreflang"), link.getAttribute("href")])),
        );
        for (const lang of locales) {
          expect(alternates[lang]).toBe(publicOrigin + "/" + lang + path);
        }
        if (path === "") {
          for (const product of ["app", "platform"]) {
            await expect(page.locator(`#product-summary a[href="/${locale}/${product}"]`)).toBeVisible();
          }
          for (const anchor of ["security", "architecture", "features", "use-cases"]) {
            await expect(page.locator("#" + anchor)).toHaveCount(1);
          }
        }
      }
    });
  }

  test("native selectors expose completed evidence without JavaScript", async ({ page }) => {
    await page.goto("/en");
    const frame = page.locator("#hero figure[data-product]");
    await expect(frame).toHaveAttribute("data-stage", "2");
    await expect(frame.getByRole("link", { name: "See the app walkthrough" })).toHaveAttribute("href", "/en/app#schedule");
    await frame.locator("#department-research").click();
    await expect(frame.getByText("Leafgrid", { exact: true })).toBeVisible();
    await frame.locator('label:has(input[value="platform"])').click();
    await expect(frame.getByText("Shipped", { exact: true })).toBeVisible();
    await expect(frame.locator('time[datetime="2026-11-08"]')).toBeVisible();
    await expect(frame.getByRole("button")).toHaveCount(0);
    await expect(page.locator('button[aria-controls="home-setup-command"]')).toBeHidden();
  });
});

for (const variant of [{ width: 390, scheme: "dark" }, { width: 1440, scheme: "light" }] as const) {
  test(`navigation and product demos follow the ${variant.scheme} theme at ${variant.width}px`, async ({ page }) => {
    await page.setViewportSize({ width: variant.width, height: 844 });
    await page.emulateMedia({ colorScheme: variant.scheme, reducedMotion: "reduce" });
    await page.goto("/en");
    const hero = page.locator("#hero");
    const frame = hero.locator("figure[data-product]");
    const nav = page.locator("nav.site-nav");
    for (const scheme of [variant.scheme, variant.scheme === "light" ? "dark" : "light"] as const) {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
      await expect(page.locator("html")).toHaveCSS("color-scheme", scheme);
      const canvas = await page.locator("body").evaluate((el) => getComputedStyle(el).backgroundColor);
      await expect(hero).toHaveCSS("background-color", canvas);
      await expect(nav).toHaveCSS("background-color", canvas);
      await expect(frame).toHaveCSS("color-scheme", scheme);
    }
    await expect(frame).toHaveAttribute("data-stage", "2");
    const report = frame.getByRole("link", { name: "See the app walkthrough" });
    await expect(report).toHaveAttribute("href", "/en/app#schedule");
    await frame.getByRole("button", { name: "Assign", exact: true }).click();
    await expect(report).toBeHidden();
    await frame.getByRole("button", { name: "Research", exact: true }).click();
    await expect(frame.getByText("Folio Pro", { exact: true }).filter({ visible: true })).toBeVisible();
    await expect(report).toBeHidden();
    await frame.getByRole("button", { name: "Deliver", exact: true }).click();
    await expect(report).toBeVisible();
    await frame.locator('label:has(input[value="platform"])').click();
    await expect(frame).toHaveAttribute("data-product", "platform");
    await frame.getByRole("button", { name: "Runs inside your app", exact: true }).click();
    const scope = frame.locator("p").filter({ hasText: "ctx.external_ref = cust_acme" });
    const result = frame.getByText("Shipped", { exact: true });
    await expect(frame.getByText("Where is order A-1001?", { exact: true })).toBeVisible();
    await expect(scope).toBeHidden();
    await expect(result).toBeHidden();
    await frame.getByRole("button", { name: "Calls your functions", exact: true }).click();
    await expect(scope).toBeVisible();
    await expect(result).toBeHidden();
    await frame.getByRole("button", { name: "Your function answers", exact: true }).click();
    await expect(frame).toHaveAttribute("data-stage", "2");
    await expect(result).toBeVisible();

    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
    if (variant.width < 1024) {
      await nav.locator('details:has(a[href="/en/platform"]) summary').click();
    }
    await nav.locator('a[href="/en/platform"]:visible').click();
    await expect(page).toHaveURL(/\/en\/platform$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.locator("main h1")).toBeInViewport();
    await expect(nav.locator("a[href*='#']")).toHaveCount(0);
    const footer = page.getByRole("contentinfo").last();
    await expect(footer.locator("a[href*='#']")).toHaveCount(0);
    await page.evaluate(() => window.scrollTo({ top: 900, behavior: "instant" }));
    if (variant.width < 1024) {
      await nav.locator('details:has(a[href="/en/platform"]) summary').click();
    }
    await nav.locator('a[href="/en/platform"]:visible').click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await footer.locator('a[href="/en/security"]').click();
    await expect(page).toHaveURL(/\/en\/security$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(variant.width);
  });
}


for (const route of [
  { path: "/app", anchor: "schedule", locale: "fr" },
  { path: "/platform", anchor: "coding-agent", locale: "de" },
]) {
  test(`changing language preserves the ${route.path} query and section`, async ({ page }) => {
    const suffix = `?from=menu&tag=customer%20scope&tag=team#${route.anchor}`;
    await page.goto(`/en${route.path}${suffix}`);
    const footer = page.getByRole("contentinfo").last();
    await footer.getByRole("combobox", { name: "Select language" }).selectOption(route.locale);
    await expect(page).toHaveURL(`/${route.locale}${route.path}${suffix}`);
    await expect(page.locator("html")).toHaveAttribute("lang", route.locale);
    await expect(page.locator("#" + route.anchor)).toBeInViewport();
  });
}

for (const target of [
  { route: "/en", id: "home-setup-command", success: "Copied" },
  { route: "/en/platform", id: "integration-prompt", success: "Prompt copied" },
]) {
  test(`copy and manual selection work for ${target.id}`, async ({ page }) => {
    await page.goto(target.route);
    const button = page.locator(`button[aria-controls="${target.id}"]`);
    const status = button.locator("..").getByRole("status");
    const content = await page.locator("#" + target.id).textContent();
    if (target.id === "home-setup-command") expect(content).toBe("npx openlegion setup");
    else expect(content).toContain("/docs/add-to-your-app");
    await page.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: async (text: string) => sessionStorage.setItem("test-copy", text) },
      });
    });
    await button.click();
    await expect(status).toHaveAttribute("data-result", "copied");
    await expect(status).toHaveText(target.success);
    expect(await page.evaluate(() => sessionStorage.getItem("test-copy"))).toBe(content);

    await page.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: async () => { throw new DOMException("Denied", "NotAllowedError"); } },
      });
    });
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(status).toHaveAttribute("data-result", "failed");
    await expect(status).toHaveText("Select the text and copy it.");
    expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(content);
  });
}

test("the Arabic guide directory links to the actual article language", async ({ page, request }) => {
  await page.goto("/ar/learn");
  const cards = page.locator("main li a[hreflang]");
  const arabicGuide = page.locator('main li a[href="/ar/learn/ai-agent-platform"]');
  await expect(arabicGuide).toHaveAttribute("hreflang", "ar");
  await expect(arabicGuide.getByRole("heading")).toContainText(/[\u0600-\u06ff]/);
  await expect(arabicGuide.locator("p")).toContainText(/[\u0600-\u06ff]/);

  const englishGuide = page.locator('main a[href="/en/learn/agent-harness"]');
  await expect(englishGuide).toHaveAttribute("hreflang", "en");
  await expect(englishGuide.getByRole("heading")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { name: new Intl.DisplayNames(["ar"], { type: "language" }).of("en"), exact: true })).toBeVisible();
  await expect(cards.first()).toHaveAttribute("hreflang", "ar");
  await expect(page.locator('main a[href="/ar/learn/agent-harness"]')).toHaveCount(0);

  const listing = await cards.evaluateAll((anchors) => anchors.map((a) => ({
    name: a.querySelector("h2, h3")!.textContent,
    url: "https://www.openlegion.ai" + a.getAttribute("href"),
  })));
  const schema = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) => {
    const nodes = scripts.flatMap((script) => {
      const data = JSON.parse(script.textContent!);
      return data["@graph"] ?? [data];
    });
    return nodes.find((node) => node["@type"] === "ItemList").itemListElement
      .map((item: { name: string; url: string }) => ({ name: item.name, url: item.url }));
  });
  expect(schema).toEqual(listing);
  const image = await page.locator('meta[property="og:image"]').getAttribute("content");
  const response = await request.get(new URL(image!).pathname);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/^image\//);
});
