import { test, expect } from "@playwright/test";
test("Portada manual con teclado y enlaces propios", async ({ page }) => {
  await page.goto("/");
  const forward = page.getByRole("button", { name: "Diapositiva siguiente" });
  const link = page.locator(".hero .more");
  await expect(link).toHaveAttribute("href", "/tratamientos");
  await forward.click();
  await expect(link).toHaveAttribute("href", "/tecnologia");
  await forward.press("ArrowRight");
  await expect(link).toHaveAttribute("href", "/tratamientos/faciales");
  await forward.press("ArrowLeft");
  await expect(page.locator(".hero h1")).toContainText("Tecnología");
  await page.getByLabel("Diapositiva anterior").click();
  await expect(link).toHaveAttribute("href", "/tratamientos");
  await page.getByLabel("Descubre más sobre nuestras especialidades").click();
  await expect(page.locator("#especialidades")).toBeInViewport();
});
test("La vista en lista mantiene la búsqueda y los filtros", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/tratamientos");
  await page.getByLabel("Categoría", { exact: true }).selectOption("laser");
  await page.getByLabel("Ver en lista").click();
  await expect(page.locator(".compact article")).toHaveCount(5);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );
  await page.getByLabel("Buscar tratamiento").fill("tatuaje");
  await expect(page.locator(".compact article")).toHaveCount(1);
  await page.getByLabel("Ver en cuadrícula").click();
  await expect(page.locator("article")).toHaveCount(1);
  await page.locator("article a").click();
  await expect(page.locator("h1")).toContainText("tatuajes");
});
test("Deslizamiento horizontal en móvil", async ({ browser }) => {
  const context = await browser.newContext({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto(process.env.TEST_URL || "http://localhost:3000/", {
    waitUntil: "networkidle",
  });
  const session = await context.newCDPSession(page);
  for (const [type, x] of [
    ["touchStart", 300],
    ["touchMove", 170],
    ["touchEnd", 0],
  ] as const) {
    await session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: x ? [{ x, y: 220 }] : [],
    });
  }
  await expect(page.locator(".hero h1")).toContainText("Tecnología");
  await context.close();
});

test("Acceso al perfil y a las fotografías autorizadas", async ({ page }) => {
  await page.goto("/");
  await page.locator(".meet").click();
  await expect(page.locator(".profile img")).toHaveAttribute(
    "alt",
    "Retrato de Karina Caballero",
  );
  await expect(page.locator(".philosophy img")).toBeVisible();
});
test("Nuevas fichas, variantes del nombre y solicitud asociada", async ({
  page,
}) => {
  for (const [q, slug, cat] of [
    ["altafrecuencia", "alta-frecuencia-facial", "faciales"],
    ["vapor ozono", "vapor-de-ozono-facial", "faciales"],
    ["lampara led", "lampara-led-facial", "faciales"],
    ["Tensamas", "tensamax-corporal", "corporales"],
  ]) {
    await page.goto("/tratamientos/" + cat);
    await page.getByLabel("Buscar tratamiento").fill(q);
    await page.locator("article a").click();
    await expect(page).toHaveURL(new RegExp("/tratamientos/" + slug + "$"));
    await page.locator("main .btn").click();
    await expect(page.locator("#treatment")).toHaveValue(slug);
  }
});
