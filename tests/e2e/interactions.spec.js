const { test, expect } = require("./visit");

const demo = (page, name) => page.locator(`[data-demo="${name}"]`);

async function drag(page, handle, dx, dy = 0) {
  await handle.scrollIntoViewIfNeeded();
  const box = await handle.boundingBox();
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + dx, y + dy, { steps: 15 });
  await page.mouse.up();
}

test("los gestos activan las superficies, el texto y los controles de animación", async ({ page }) => {
  const nebula = demo(page, "NebulaDrift").getByRole("heading");
  await nebula.hover({ position: { x: 10, y: 12 } });
  await expect(demo(page, "NebulaDrift").locator('[style*="translate"]').first()).toBeAttached();
  const stars = demo(page, "StarfallField");
  await stars.getByRole("heading").click();
  await expect(stars.locator('[style*="ia-starfall"]').first()).toBeAttached();
  await demo(page, "PulseGrid").locator(".cursor-pointer").first().click();
  const flux = demo(page, "FluxBorder").locator('[style*="--ia-speed"]');
  const before = await flux.evaluate(e => e.style.getPropertyValue("--ia-speed"));
  await flux.hover();
  await expect.poll(() => flux.evaluate(e => e.style.getPropertyValue("--ia-speed"))).not.toBe(before);
  const loop = demo(page, "LoopCards");
  await loop.getByText("Pause", { exact: true }).click();
  await expect(loop.getByText("Play", { exact: true })).toBeVisible();
  await loop.getByRole("button", { name: /left|right/ }).click();
  await loop.getByText("3x").click();
  await loop.getByText("Play", { exact: true }).click();
  const bloom = demo(page, "BloomText");
  await bloom.getByRole("button").click();
  await bloom.locator("span.cursor-pointer").first().click();
  const trail = demo(page, "TrailBeam");
  await trail.scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 350);
  await expect(trail.locator('[style*="scaleY"]').first()).toBeAttached();
});

test("se pueden reordenar las tarjetas Bento por arrastre", async ({ page }) => {
  const cards = demo(page, "BentoGrid").locator("[data-bento-id]");
  const first = cards.first();
  await first.scrollIntoViewIfNeeded();
  const a = await first.boundingBox();
  const b = await cards.nth(1).boundingBox();
  await drag(page, first, b.x + b.width / 2 - a.x - a.width / 2, b.y + b.height / 2 - a.y - a.height / 2);
  await expect(first).toHaveAttribute("data-bento-id", "2");
});

test("el menú orbital, las pestañas, la búsqueda y el acordeón responden", async ({ page }) => {
  const orbit = demo(page, "OrbitalMenu").getByRole("button");
  await orbit.first().click();
  await expect.poll(() => orbit.count()).toBeGreaterThan(1);
  await orbit.nth(1).click();
  await expect(orbit).toHaveCount(1);
  const kinetic = demo(page, "KineticMorphText");
  await kinetic.getByRole("button").last().click();
  await expect(kinetic.getByRole("heading", { name: "Delightful" })).toBeVisible();
  await demo(page, "FluidTabs").getByRole("button", { name: "Code" }).click();
  const accord = demo(page, "InteractiveAccordion");
  await accord.getByText("Modern Architecture").click();
  await expect(accord.getByText(/Built with React/)).toBeVisible();
  await accord.getByText("Modern Architecture").click();
  await expect(accord.getByText(/Built with React/)).toHaveCount(0);
  const search = demo(page, "MorphingSearch");
  await search.locator("svg").first().click();
  await search.getByRole("textbox").fill("intera");
  await expect(search.getByRole("textbox")).toHaveValue("intera");
  await search.getByRole("button").click();
  await expect(search.getByRole("textbox")).toHaveCount(0);
});

test("el deslizador, la confirmación y la pila responden al puntero", async ({ page }) => {
  const elastic = demo(page, "ElasticSlider");
  await drag(page, elastic.locator(".cursor-grab"), 60);
  await expect(elastic.getByText("50", { exact: true })).toHaveCount(0);
  const swipe = demo(page, "SwipeToConfirm");
  await drag(page, swipe.locator(".cursor-grab"), 240);
  await expect(swipe.getByText("Confirmed", { exact: true })).toBeVisible();
  await swipe.getByRole("button", { name: "Reset" }).click();
  await expect(swipe.locator(".cursor-grab")).toBeVisible();
  const stack = demo(page, "GlassStack").locator(".cursor-pointer").first();
  const front = stack.locator('[style*="z-index: 3"] h3');
  const title = await front.textContent();
  await stack.click();
  await expect(front).not.toHaveText(title);
});

test("las demos de puntero y los componentes clásicos se pueden recorrer", async ({ page }) => {
  await demo(page, "SpotlightGrid").getByText("Realtime", { exact: true }).hover();
  await demo(page, "MagneticButton").getByRole("button").click();
  await demo(page, "PerspectiveCard").getByRole("heading").hover();
  await demo(page, "MagneticDock").locator(".cursor-pointer").first().click();
  await demo(page, "InteractiveLens").locator(".touch-none").hover();
  await expect(demo(page, "InteractiveLens").locator('[style*="radial-gradient"]').first()).toBeAttached();
  const profile = demo(page, "CardProfile");
  await profile.getByText("Portfolio", { exact: true }).click();
  await profile.getByText("Follow", { exact: true }).click();
  const login = demo(page, "ButtonCard");
  await login.getByText("Get Started").click();
  await login.getByPlaceholder("Email", { exact: true }).fill("qa@example.test");
  await login.getByPlaceholder("Password").fill("local-example");
  await login.getByRole("checkbox").check();
  await login.getByText("✕", { exact: true }).click();
  const activities = demo(page, "Activities");
  await activities.getByText("Show", { exact: true }).click();
  await activities.getByText("Hide", { exact: true }).click();
  await demo(page, "GiftBox").locator("section.group").hover();
  for (const name of ["CatLoader", "BorderImage", "TextMasking", "TreeTriangle", "Tree"]) {
    const sample = demo(page, name).locator(":scope > div").last();
    await sample.scrollIntoViewIfNeeded();
    await expect(sample).toBeInViewport();
  }
});
