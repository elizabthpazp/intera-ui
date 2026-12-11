const { expect, test: base } = require("@playwright/test");

const test = base.extend({
  page: async ({ page }, use) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto("/", { waitUntil: "domcontentloaded" });
    // The server HTML appears before React attaches its event handlers.
    await expect.poll(() => page.locator("#taller canvas").first().evaluate(canvas =>
      canvas.width > 0 && canvas.getContext("2d").getImageData(0, 0, 1, 1).data[3]
    ), { timeout: 20000 }).toBe(255);
    await use(page);
    expect(errors).toEqual([]);
  },
});

module.exports = { test, expect };
