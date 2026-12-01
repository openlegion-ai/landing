import { expect, test } from "@playwright/test";

test("a translated comparison links its earlier product details to today's controls", async ({ page }) => {
  await page.goto("/fr/comparison/pydantic-ai");
  const context = page.getByRole("note");
  await expect(context).toContainText("description antérieure");
  for (const path of ["platform", "security", "pricing"]) {
    await expect(context.locator(`a[href="/fr/${path}"]`)).toBeVisible();
  }
  await expect(page.getByRole("article")).toHaveAttribute("aria-describedby", "product-context");
  await expect(page.getByRole("article").getByRole("link", { name: /moteur V1/i }))
    .toHaveAttribute("href", "https://docs.openlegion.ai/previous-system");
});

test("a keyboard can scroll a wide comparison table on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/fr/comparison/pydantic-ai");
  const table = page.locator(".table-scroll").first();
  await table.focus();
  await expect(table).toBeFocused();
  await table.press("ArrowRight");
  await expect.poll(() => table.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});

test("history follows the edition and the public English reference", async ({ request }) => {
  const archived = "/comparison/litellm";
  const revised = "/learn/llm-structured-output";
  const translated = "/learn/ai-agent-audit-log";
  const samples: [string, boolean][] = [
    ["/en" + archived, true],
    ["/en" + revised, false],
    ["/en" + translated, false],
    ["/ru" + translated, true],
    ["/fr" + translated, false],
    ["/en/learn/what-is-an-ai-agent", false],
    ["/en/learn/multi-agent-systems", false],
    ["/ja/learn/multi-agent-systems", true],
  ];
  for (const [url, expected] of samples) {
    const response = await request.get(url);
    expect(response.ok(), url).toBe(true);
    expect((await response.text()).includes('id="product-context"'), url).toBe(expected);
  }

  const reference = await (await request.get("/llms-full.txt")).text();
  for (const [slug, expected] of [[archived, true], [revised, false], ["/learn/multi-agent-systems", false]] as const) {
    const content = reference.split(`<!-- https://www.openlegion.ai/en${slug} | last_updated:`)[1];
    expect(content).toBeDefined();
    const edition = content.split("<!-- https://www.openlegion.ai/en")[0];
    expect(edition.includes("This article preserves an earlier description"), slug).toBe(expected);
  }

  const deepseek = await (await request.get("/en/deepseek-v4-agents")).text();
  expect(deepseek).toContain('id="product-context"');
  expect(deepseek).toContain("an active plan lets you run tasks in Fast or Thorough mode");
  expect(deepseek).not.toContain('"@type":"HowTo"');
});
