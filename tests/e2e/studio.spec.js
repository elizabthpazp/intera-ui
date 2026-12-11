const { readFile } = require("node:fs/promises");
const { test, expect } = require("./visit");

test("las nueve combinaciones cambian la imagen y las favoritas permiten volver a ella", async ({ page }) => {
  const studio = page.locator("#taller");
  const button = name => studio.getByRole("button", { name, exact: true });
  const renderings = new Set();
  for (const title of ["Órbita", "Pliegue", "Marea"]) {
    await expect(studio.getByRole("img", { name: new RegExp(title) })).toBeVisible();
    for (const color of ["Ultramar", "Carmín", "Bosque"]) {
      await studio.getByText(color, { exact: true }).click();
      await expect(studio.getByRole("radio", { name: color })).toBeChecked();
      await expect.poll(async () => {
        const picture = await studio.locator("canvas").first().evaluate(c => c.toDataURL());
        renderings.add(picture);
        return renderings.size;
      }).toBe(3 * ["Órbita", "Pliegue", "Marea"].indexOf(title) + ["Ultramar", "Carmín", "Bosque"].indexOf(color) + 1);
    }
    await button(`Marcar ${title} como favorita`).click();
    await button("Matriz siguiente").press("Enter");
  }
  await expect(studio.getByRole("img", { name: /Órbita/ })).toBeVisible();
  await button("Pliegue").click();
  await button("Marcar Pliegue como favorita").click();
  await expect(button("Pliegue")).toHaveCount(0);
  await button("Matriz anterior").press("Space");
  await button("Matriz anterior").press("Space");
  await expect(studio.getByRole("img", { name: /Marea/ })).toBeVisible();
});

test("el registro conserva su valor y exporta un PNG con las tintas elegidas", async ({ page }) => {
  const studio = page.locator("#taller");
  const slider = studio.getByRole("slider");
  await slider.press("Home");
  await expect(slider).toHaveValue("-20");
  await slider.press("End");
  await slider.press("ArrowLeft");
  await expect(slider).toHaveValue("19");
  const poster = studio.getByRole("img", { name: /Estampa/ });
  await poster.scrollIntoViewIfNeeded();
  const rect = await poster.boundingBox();
  await page.mouse.move(rect.x + rect.width * 0.8, rect.y + rect.height / 2);
  await page.mouse.down();
  await page.mouse.move(rect.x + rect.width * 0.1, rect.y + rect.height / 2, { steps: 8 });
  await page.mouse.up();
  await expect(slider).toHaveValue("-20");
  await studio.getByText("Bosque", { exact: true }).click();
  await page.getByRole("button", { name: "Activar tema oscuro" }).click();
  await expect(slider).toHaveValue("-20");
  await expect(studio.getByRole("radio", { name: "Bosque" })).toBeChecked();
  const pending = page.waitForEvent("download");
  await studio.getByRole("button", { name: "Descargar PNG" }).click();
  const file = await pending;
  expect(file.suggestedFilename()).toBe("intera-Órbita-01.png");
  const png = await readFile(await file.path());
  expect(png.subarray(1, 4).toString()).toBe("PNG");
  expect(png.readUInt32BE(16)).toBe(2400);
  expect(Math.abs(png.readUInt32BE(20) - 2400 * rect.height / rect.width)).toBeLessThan(2);
  // Decode the actual download and sample the ink and the paper.
  const pixels = await page.evaluate(async base64 => {
    const image = new Image();
    image.src = "data:image/png;base64," + base64;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image, 0, 0);
    return [[0, 0], [0.5, 0.119]].map(([x, y]) => Array.from(
      ctx.getImageData(Math.floor(x * image.width), Math.floor(y * image.height), 1, 1).data
    ));
  }, png.toString("base64"));
  expect(pixels).toEqual([[246, 242, 221, 255], [18, 83, 74, 255]]);
});

test("copia los colores y permite recuperarlos con el portapapeles bloqueado", async ({ page, context, browserName }) => {
  const studio = page.locator("#taller");
  const expected = "--intera-ink: #8c2054;\n--intera-overprint: #ef9250;";
  await studio.getByRole("radio", { name: "Ultramar" }).press("ArrowRight");
  await expect(studio.getByRole("radio", { name: "Carmín" })).toBeChecked();
  if (browserName === "chromium") {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await studio.getByRole("button", { name: "Copiar CSS" }).click();
    await expect(studio.getByText("CSS copiado")).toBeVisible();
    expect((await page.evaluate(() => navigator.clipboard.readText())).replaceAll("\r", "")).toBe(expected);
  }
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
  await studio.getByRole("button", { name: /CSS/ }).click();
  const manual = studio.getByRole("textbox");
  await expect(manual).toHaveValue(expected);
  await manual.focus();
  expect(await manual.evaluate(t => t.value.slice(t.selectionStart, t.selectionEnd))).toBe(expected);
});
