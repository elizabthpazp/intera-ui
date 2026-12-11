const { test, expect } = require("./visit");

test("el gesto horizontal ajusta el registro y el vertical permite recorrer la página", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Requiere un contexto táctil");
  const studio = page.locator("#taller");
  const client = await page.context().newCDPSession(page);
  const poster = studio.getByRole("img", { name: /Estampa/ });
  await studio.getByRole("button", { name: "Matriz siguiente" }).tap();
  await studio.getByText("Carmín", { exact: true }).tap();
  await expect(studio.getByRole("img", { name: /Pliegue/ })).toBeVisible();
  await expect(studio.getByRole("radio", { name: "Carmín" })).toBeChecked();
  await poster.scrollIntoViewIfNeeded();
  const box = await poster.boundingBox();
  async function swipe(dx, dy) {
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    await client.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let i = 1; i <= 6; i++) {
      await client.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + dx * i / 6, y: y + dy * i / 6 }] });
    }
    await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  }
  await swipe(120, 0);
  await expect(studio.getByRole("slider")).toHaveValue("20");
  const before = await page.evaluate(() => scrollY);
  await swipe(0, -110);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before);
});
