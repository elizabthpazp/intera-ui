const { test, expect } = require("@playwright/test");

test("cada enlace del catálogo abre una demo accesible y permite volver", async ({ page }) => {
  await page.goto("/#independientes", { waitUntil: "domcontentloaded" });
  const catalog = page.locator("#independientes");
  for (const name of ["SeatAtlas", "PennySplit", "ShadowBench", "FocusDial", "MeridianBoard"]) {
    const card = catalog.locator(`[data-demo="${name}"]`);
    await expect(card.getByRole("heading", { level: 4 })).toBeVisible();
    await card.getByRole("link", { name, exact: true }).click();
    await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
    const demo = page.getByRole("region", { name, exact: true });
    await expect(demo.getByRole("heading", { level: 2 })).toBeVisible();
    if (name === "ShadowBench") {
      await expect(demo.getByRole("img", { name: "Vista previa" })).toBeVisible();
    }
    await page.getByRole("link", { name: "Volver al catálogo" }).click();
    await expect(catalog).toBeVisible();
  }
});

test("SeatAtlas confirma localidades libres y permite revisar la selección", async ({ page }) => {
  await page.goto("/demo/seat-atlas");
  await expect(page.getByRole("button", {name:"A2",exact:true})).toBeDisabled();
  const confirm = page.getByText("Confirmar selección");
  await expect(confirm).toBeDisabled();
  const available = page.getByRole("button", {name:"A1",exact:true});
  await expect(available).toBeEnabled();
  await available.press("Space");
  await confirm.click();
  await expect(page.getByText("Selección confirmada · A1")).toBeVisible();
  await page.getByRole("button", {name:"A1",exact:true}).click();
  await expect(confirm).toBeDisabled();
});

test("PennySplit conserva los céntimos sobrantes y valida el importe", async ({ page }) => {
  await page.goto("/demo/penny-split");
  await page.getByRole("spinbutton").fill("10");
  await expect(page.getByText(/2 × 3,33/)).toBeVisible();
  await expect(page.getByText(/1 × 3,34/)).toBeVisible();
  await page.getByRole("button",{name:"10%",exact:true}).click();
  await page.getByRole("button",{name:"Añadir persona"}).click();
  await expect(page.getByText(/4 × 2,75/)).toBeVisible();
  await page.getByRole("spinbutton").fill("");
  await expect(page.getByText("Introduce un importe válido.")).toBeVisible();
});

test("ShadowBench produce el mismo desplazamiento en la muestra y en el CSS", async ({ page }) => {
  await page.goto("/demo/shadow-bench");
  const horizontal = page.getByRole("slider").first();
  await expect(horizontal).toBeEnabled();
  await horizontal.press("Home");
  await expect(page.getByRole("textbox")).toHaveValue("box-shadow: -40px 16px 24px #454077;");
  await expect(page.getByLabel("Vista previa")).toHaveCSS("box-shadow", /-40px 16px 24px/);
});

test("FocusDial pausa, continúa, completa y reinicia la sesión", async ({ page }) => {
  await page.goto("/demo/focus-dial");
  await page.clock.install();
  await page.getByRole("button",{name:"Iniciar",exact:true}).click();
  await page.clock.fastForward(60000);
  await expect(page.getByRole("timer")).toHaveText("24:00");
  await page.getByText("Pausar").click();
  await page.clock.fastForward(60000);
  await expect(page.getByRole("timer")).toHaveText("24:00");
  await page.getByText("Continuar").click();
  await page.clock.fastForward(24*60000);
  await expect(page.getByText("Sesión completada")).toBeVisible();
  await page.getByText("Reiniciar").click();
  await expect(page.getByRole("timer")).toHaveText("25:00");
});

test("MeridianBoard convierte el mismo instante con cambio de día y horario de verano", async ({ page }) => {
  await page.goto("/demo/meridian-board");
  await page.getByLabel("Fecha UTC").fill("2026-07-07");
  await page.getByLabel("Hora UTC").fill("23:00");
  await expect(page.getByText("01:00", {exact:true})).toBeVisible();
  await expect(page.getByText("08:00", {exact:true})).toBeVisible();
  await page.getByLabel("Fecha UTC").fill("2026-01-07");
  await expect(page.getByText("00:00", {exact:true})).toBeVisible();
});
