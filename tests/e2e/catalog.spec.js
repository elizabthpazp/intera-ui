const { readFile } = require("node:fs/promises");
const { test, expect } = require("./visit");

function demo(page, name) {
  return page.locator(`[data-demo="${name}"]`);
}

test("la tabla filtra, ordena, pagina, selecciona y exporta las filas filtradas", async ({ page }) => {
  const table = demo(page, "SmartTable");
  await table.getByRole("button", { name: "2", exact: true }).click();
  await expect(table.getByText(/pág 2\/2/)).toBeVisible();
  await table.getByRole("button", { name: "trial", exact: true }).click();
  await table.getByRole("button", { name: "Cliente" }).click();
  await table.getByRole("button", { name: "select all" }).click();
  await expect(table.getByText(/2 seleccionados/)).toBeVisible();
  const pending = page.waitForEvent("download");
  await table.getByRole("button", { name: "CSV (2)" }).click();
  const csv = await readFile(await (await pending).path(), "utf8");
  expect(csv.trim().split(/\r?\n/)).toHaveLength(3);
  expect(csv).toContain("Loomify");
  expect(csv).toContain("Orión");
  await table.getByRole("textbox").fill("zzzzzz");
  await expect(table.getByText("Sin resultados")).toBeVisible();
  await table.getByText("Limpiar filtros").click();
  await expect(table.getByRole("button", { name: "CSV (8)" })).toBeVisible();
});

test("el asistente valida, conserva el borrador al cambiar tema y termina el recorrido", async ({ page }) => {
  const wizard = demo(page, "FlowWizard");
  const next = wizard.getByText("Continuar");
  await next.click();
  await expect(wizard.getByText("Email inválido")).toBeVisible();
  const name = wizard.getByPlaceholder("Tu nombre");
  await name.fill("Prueba local");
  await page.getByRole("button", { name: "Activar tema oscuro" }).click();
  await expect(name).toHaveValue("Prueba local");
  await wizard.getByPlaceholder("email@empresa.com").fill("qa@example.test");
  await next.click();
  await wizard.getByRole("button", { name: /Enterprise/ }).click();
  await next.click();
  await expect(wizard.getByText("Tarjeta incompleta")).toBeVisible();
  await wizard.getByRole("button", { name: /Starter/ }).click();
  await next.click();
  await wizard.getByRole("checkbox").click();
  await wizard.getByText("Lanzar proyecto").click();
  await expect(wizard.getByText("¡Listo, Prueba!")).toBeVisible();
  await wizard.getByText("Crear otro").click();
  await expect(name).toHaveValue("");
});

test("la carga rechaza archivos incorrectos y admite una prueba válida", async ({ page }) => {
  const drop = demo(page, "DropVault");
  const input = drop.locator('input[type="file"]');
  await input.setInputFiles([
    { name: "notas.txt", mimeType: "text/plain", buffer: Buffer.from("muestra") },
    { name: "grande.pdf", mimeType: "application/pdf", buffer: Buffer.alloc(9 * 1024 * 1024) },
    { name: "prueba.png", mimeType: "image/png", buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=", "base64") },
  ]);
  await expect(drop.getByText("Tipo no permitido")).toBeVisible();
  await expect(drop.getByText(/supera 8MB/)).toBeVisible();
  await expect(drop.getByText("LISTO", { exact: true })).toBeVisible();
  await drop.getByText("Limpiar todo").click();
  await expect(drop.getByText("prueba.png")).toHaveCount(0);
});

test("la reserva requiere elegir una hora y mantiene la confirmación", async ({ page }) => {
  const calendar = demo(page, "SlotPicker");
  await calendar.getByRole("button", { name: "Hoy" }).locator("..").getByRole("button").last().click();
  await calendar.getByRole("button", { name: "15", exact: true }).click();
  await expect(calendar.getByText("Elige una hora")).toBeDisabled();
  const hours = calendar.getByRole("button", { name: /^\d\d:\d\d$/ }).and(calendar.locator(":enabled"));
  const time = await hours.first().innerText();
  await hours.first().click();
  await calendar.getByRole("button", { name: "Confirmar " + time }).click();
  await expect(calendar.getByText("Reservado: día 15 · " + time)).toBeVisible();
  await expect(calendar.getByRole("button", { name: time, exact: true })).toBeDisabled();
  await expect(calendar.getByText("Reservado: día 15 · " + time)).toBeVisible();
  await calendar.getByText("Cambiar").click();
  await expect(calendar.getByText("Elige una hora")).toBeDisabled();
});

test("el precio refleja los seats, el periodo y los extras", async ({ page }) => {
  const price = demo(page, "PriceForge");
  await price.getByRole("slider").press("Home");
  await price.getByRole("switch").click();
  await price.getByRole("button", { name: /SSO/ }).click();
  await expect(price.getByRole("button", { name: /Empezar/ })).toContainText("$12/mes");
  await price.getByRole("button", { name: /Soporte priority/ }).click();
  await expect(price.getByRole("button", { name: /Empezar/ })).toContainText("$111/mes");
  await price.getByRole("switch").click();
  await expect(price.getByRole("button", { name: /Empezar/ })).toContainText("$88.8/mes");
});

test("el tablero permite crear, mover y eliminar una tarea", async ({ page }) => {
  const board = demo(page, "FlowBoard");
  await board.getByRole("textbox").fill("Revisar la estampa");
  await board.getByRole("textbox").press("Enter");
  const card = board.locator("[draggable=true]").filter({ hasText: "Revisar la estampa" });
  const done = board.getByText("Listo", { exact: true }).locator("../..");
  await card.dragTo(done);
  await expect(done.getByText("Revisar la estampa")).toBeVisible();
  await expect(card).toHaveCount(1);
  await card.hover();
  await card.getByRole("button", { name: "delete" }).click();
  await expect(card).toHaveCount(0);
});

test("la paleta abre y cierra el panel y se manejan los controles por teclado", async ({ page }) => {
  await page.keyboard.press("Control+k");
  const query = page.getByPlaceholder("Type a command or search...");
  await query.fill("zzzzz");
  await expect(page.getByText(/No results for/)).toBeVisible();
  await query.fill("bottom");
  await query.press("Enter");
  const close = page.getByRole("button", { name: "Close", exact: true });
  await close.click();
  await expect(close).toHaveCount(0);
  await demo(page, "BottomSheet").getByText("Open Sheet").click();
  await close.click();
  const slider = demo(page, "LiquidProgress").getByRole("slider");
  await slider.press("ArrowUp");
  await expect(slider).toHaveAttribute("aria-valuenow", "69");
  await slider.press("ArrowDown");
  await expect(slider).toHaveAttribute("aria-valuenow", "64");
  const compare = demo(page, "ImageCompare").locator('[role="slider"]');
  await compare.press("ArrowRight");
  await expect(compare).not.toHaveAttribute("aria-valuenow", "50");
});

test("las 45 demos del catálogo caben en móvil, tableta y escritorio", async ({ page }) => {
  const demos = page.locator("[data-demo]");
  await expect(demos).toHaveCount(45);
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(() => page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(width);
    const overflow = await demos.evaluateAll(els => els.filter(e => {
      const rect = e.getBoundingClientRect();
      return !rect.height || rect.right > innerWidth + 1 || rect.left < -1;
    }).map(e => e.dataset.demo));
    expect(overflow).toEqual([]);
  }
});
