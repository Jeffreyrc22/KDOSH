import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { treatments } from "../../src/data/treatments";
import { categories, categoryKeys, nav } from "../../src/config/site";
import { today } from "../../src/lib/validations";
const paths = [
  ...nav.map(([p]) => p),
  "/agendar",
  "/politica-de-privacidad",
  "/terminos-y-condiciones",
  ...[...categoryKeys, ...treatments.map((t) => t.slug)].map(
    (slug) => "/tratamientos/" + slug,
  ),
];
test("Rutas, SEO, enlaces locales y exclusiones", async ({ request }) => {
  const urls = new Set<string>();
  const xml = await (await request.get("/sitemap.xml")).text();
  expect((await request.get("/robots.txt")).ok()).toBeTruthy();
  const titles = new Set();
  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()["x-frame-options"]).toBe("DENY");
    const html = await response.text();
    expect(html).not.toMatch(
      /Carboxiterapia|Sueroterapia|Centrífuga|Dermapen/i,
    );
    expect(html).toContain('rel="canonical"');
    expect(html).toContain("og:title");
    expect(html.match(/<h1[ >]/g)?.length, path).toBe(1);
    titles.add(html.match(/<title>(.+?)<\/title>/)?.[1]);
    for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g))
      urls.add(href.split(/[?#]/)[0]);
    expect(xml).toContain(path + "</loc>");
  }
  expect(titles.size).toBe(paths.length);
  expect([...urls].filter((url) => !paths.includes(url))).toEqual([]);
  for (const path of ["/no-existe", "/tratamientos/desconocido"])
    expect((await request.get(path)).status()).toBe(404);
});
test("Menús, navegación y acordeón", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Tratamientos", exact: true }).click();
  await page.keyboard.press("Escape");
  await expect(page.locator(".dropdown")).toHaveCount(0);
  await page.locator(".faq summary").first().press("Enter");
  await expect(page.locator(".faq details[open]")).toHaveCount(1);
  await page.locator(".desktop-nav button").click();
  await page.locator(".dropdown").getByText("Láser").click();
  await expect(page.locator("article")).toHaveCount(5);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByLabel("Abrir menú").click();
  await page.locator(".panel summary").click();
  await page.locator(".panel").getByText("Faciales").click();
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(page.locator("article")).toHaveCount(12);
});
test("Catálogo, búsqueda sin tildes, filtros y enlaces contextuales", async ({
  page,
}) => {
  await page.goto("/tratamientos");
  await expect(page.locator("article")).toHaveCount(treatments.length);
  await page.getByLabel("Buscar tratamiento").fill("depilacion");
  await expect(page.locator("article")).toHaveCount(1);
  await page
    .getByLabel("Categoría", { exact: true })
    .selectOption("corporales");
  await expect(page.getByText("Sin coincidencias")).toBeVisible();
  await page.getByText("Limpiar filtros").click();
  await page.getByLabel("Objetivo estético").selectOption("Rejuvenecimiento");
  await page.getByLabel("Buscar tratamiento").fill("radio");
  await page.locator("article a").click();
  await expect(page.locator("h1")).toHaveText("Radiofrecuencia facial");
  expect(
    decodeURIComponent(
      (await page.locator(".floating").getAttribute("href")) || "",
    ),
  ).toContain("Radiofrecuencia facial");
  await page.locator("main .btn").click();
  await expect(page.locator("#treatment")).toHaveValue(
    "radiofrecuencia-facial",
  );
  await expect(page.locator("#category")).toHaveValue("faciales");
});
async function prepare(page: Page, path: string) {
  await page.addInitScript(() => {
    window.open = (url) => {
      document.body.dataset.opened = String(url);
      return null;
    };
  });
  await page.goto(path);
  const send = page.getByRole("button", { name: "WhatsApp", exact: true });
  await send.click();
  await expect(page.locator("#consent-error")).toBeVisible();
  await page.fill("#name", "María Pérez");
  await page.fill("#phone", "+57 300 000 0000");
  await page.check("#consent");
  return send;
}
async function message(page: Page) {
  await expect(page.getByRole("status")).toContainText("Mensaje preparado");
  const url = new URL(
    (await page.locator("body").getAttribute("data-opened")) || "",
  );
  expect(url.origin + url.pathname).toEqual("https://wa.me/573015759234");
  const text = url.searchParams.get("text")!;
  expect(text).toContain("María Pérez");
  expect(text).toContain("+57 300 000 0000");
  return text;
}
test("Solicitud, fecha, correo, validaciones y codificación", async ({
  page,
}) => {
  const send = await prepare(page, "/agendar");
  await page.fill("#date", "2021-01-01");
  await page.fill("#email", "dato@");
  await page.selectOption("#category", "laser");
  await page.selectOption("#treatment", "hollywood-peeling");
  await page.selectOption("#shift", "Mañana");
  await send.click();
  await expect(page.locator("#date-error")).toBeVisible();
  await expect(page.locator("#email-error")).toBeVisible();
  await page.fill("#date", today());
  await page.fill("#email", "");
  await send.click();
  const text = await message(page);
  expect(text).toContain("Hollywood Peeling / Carbon Peeling");
  expect(text).toContain("Mañana");
  expect(text).toContain(categories.laser);
  expect(text).not.toContain("Correo:");
});
test("Contacto por llamada, correo y WhatsApp", async ({ page }) => {
  const send = await prepare(page, "/contacto");
  await expect(page.locator("main a[href^='tel:']")).toHaveAttribute(
    "href",
    "tel:+573015759234",
  );
  await expect(page.locator("main a[href^='mailto:']")).toHaveAttribute(
    "href",
    "mailto:dr.karina2418@gmail.com",
  );
  await page.selectOption("#subject", "Precios y promociones");
  await send.click();
  expect(await message(page)).toContain("Precios y promociones");
});
async function mailDraft(page: Page) {
  await page.getByRole("button", { name: "Abrir correo" }).click();
  const help = page.locator(".draft-help");
  await expect(help).toContainText("Borrador preparado");
  const opened = await page.locator("body").getAttribute("data-opened");
  await expect(help.getByRole("link")).toHaveAttribute("href", opened!);
  const mail = new URL(opened!);
  expect(mail.protocol).toBe("mailto:");
  expect(mail.pathname).toBe("dr.karina2418@gmail.com");
  expect([...mail.searchParams.keys()]).toEqual(["subject", "body"]);
  const body = mail.searchParams.get("body")!;
  expect(body).toContain("Karina Caballero & Asociados");
  expect(body).toContain("María Pérez\r\nNúmero de contacto: +57 300 000 0000");
  expect(body).not.toContain("undefined");
  return { body, subject: mail.searchParams.get("subject") };
}
test("Correo de contacto, validación, copia y cambio de canal", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text: string) => {
          document.body.dataset.copied = text;
        },
      },
    });
  });
  const wa = await prepare(page, "/contacto");
  const mail = page.getByRole("button", { name: "Abrir correo" });
  await page.selectOption("#subject", "Horarios y ubicación");
  await page.fill("#email", "maria@");
  await mail.click();
  await expect(page.locator("#email-error")).toBeVisible();
  await page.fill("#email", "maria+prueba@example.com");
  await page.uncheck("#consent");
  await mail.click();
  await expect(page.locator("#consent-error")).toBeVisible();
  await expect(page.locator("body")).not.toHaveAttribute("data-opened");
  await page.check("#consent");
  const { body, subject } = await mailDraft(page);
  expect(subject).toBe("Consulta · Horarios y ubicación");
  expect(body).toContain("Motivo: Horarios y ubicación");
  expect(body).toContain("Correo: maria+prueba@example.com");
  expect(body).not.toContain("Fecha preferida");
  await page.getByRole("button", { name: "Copiar mensaje" }).click();
  await expect(page.getByText("Mensaje copiado.")).toBeVisible();
  expect(await page.locator("body").getAttribute("data-copied")).toBe(body);
  await wa.click();
  expect(await message(page)).toContain("Horarios y ubicación");
  await expect(page.getByText("Borrador preparado.")).toHaveCount(0);
});
test("Correo de valoración médica en móvil sin acceso al portapapeles", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  const path = "/agendar?tratamiento=plasma-facial";
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.screenshot({
    path: "reports/valoracion-prp-movil.png",
    fullPage: true,
    animations: "disabled",
  });
  await prepare(page, path);
  await page.fill("#date", today());
  await page.selectOption("#shift", "Mañana");
  const { body, subject } = await mailDraft(page);
  expect(subject).toBe("Solicitud de valoración médica");
  expect(body).toContain("Plasma facial rico en plaquetas (PRP)");
  expect(body).toContain(
    "Fecha preferida: " + today().split("-").reverse().join("/"),
  );
  expect(body).toContain("Jornada: Mañana");
  expect(body).not.toContain("Correo:");
  await page.getByRole("button", { name: "Copiar mensaje" }).click();
  await expect(page.locator("textarea")).toHaveValue(
    body.replaceAll("\r\n", "\n"),
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );
  await page
    .locator(".draft-help")
    .screenshot({ path: "reports/correo-movil.png", animations: "disabled" });
  await page.selectOption("#category", "laser");
  await expect(page.locator(".draft-help")).toHaveCount(0);
  await expect(page.locator("#treatment")).toHaveValue("");
  await page.selectOption("#treatment", "hollywood-peeling");
  const updated = await mailDraft(page);
  await expect(page.locator(".book-intro img")).toHaveAttribute(
    "src",
    /carbon/,
  );
  await expect(page.locator(".treatment-choice span")).toContainText(
    "Hollywood Peeling",
  );
  expect(updated.subject).toBe("Solicitud de valoración estética");
  expect(updated.body).toContain("Hollywood Peeling");
  expect(updated.body).not.toContain("Plasma");
});
test("Borradores de correo de todos los tratamientos activos", async ({
  page,
}) => {
  await prepare(page, "/agendar");
  await page.fill("#date", today());
  await page.selectOption("#shift", "Tarde");
  for (const t of treatments) {
    await page.selectOption("#category", t.category);
    await page.selectOption("#treatment", t.slug);
    const { body, subject } = await mailDraft(page);
    expect(body).toContain("Tratamiento de interés: " + t.name);
    expect(body).toContain("Categoría: " + categories[t.category]);
    expect(subject).toBe(
      "Solicitud de valoración " +
        (t.medicalAssessment ? "médica" : "estética"),
    );
  }
});
for (const [width, height] of [
  [360, 780],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1440, 900],
  [1920, 1080],
]) {
  test("Visual e imágenes a " + width, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    for (const url of [
      "/",
      "/tratamientos",
      "/tratamientos/tonificacion-gluteos",
      "/agendar",
      "/tecnologia",
      "/nosotros",
      "/contacto",
      "/promociones",
    ]) {
      await page.goto(url);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(document.images, (img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
      });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        url,
      ).toBeLessThanOrEqual(width);
      if (width <= 1024 && url === "/agendar") {
        const overlap = await page.evaluate(() => {
          const w = document
            .querySelector(".floating")!
            .getBoundingClientRect();
          return Array.from(
            document.querySelectorAll(
              "header .head-inner>a,header .hamburger,form input,form select",
            ),
          ).some((el) => {
            const r = el.getBoundingClientRect();
            return (
              r.left < w.right &&
              r.right > w.left &&
              r.bottom > w.top &&
              r.top < w.bottom
            );
          });
        });
        expect(overlap).toBe(false);
      }
      if (url === "/")
        await page.screenshot({
          path: "reports/inicio-" + width + ".png",
          animations: "disabled",
        });
      if (
        [390, 1440].includes(width) &&
        [
          "/",
          "/agendar",
          "/contacto",
          "/tratamientos",
          "/tecnologia",
          "/nosotros",
        ].includes(url)
      )
        await page.screenshot({
          path: "reports/" + (url.slice(1) || "portada") + "-" + width + ".jpg",
          fullPage: true,
          animations: "disabled",
        });
    }
    expect(errors).toEqual([]);
  });
}
for (const path of [
  "/",
  "/agendar",
  "/contacto",
  "/tratamientos",
  "/tecnologia",
  "/nosotros",
  "/promociones",
  "/tratamientos/depilacion-laser",
]) {
  test("Accesibilidad " + path, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      results.violations.map((v) => [
        v.id,
        v.nodes.map((n) => n.target).slice(0, 4),
      ]),
    ).toEqual([]);
  });
}
test("Ampliación y página de error", async ({ page }) => {
  await page.goto("/tecnologia");
  await page.locator(".zoom").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.goto("/no-existe");
  await expect(page.locator("h1")).toContainText("no encontrada");
  await page.getByText("Volver al inicio").click();
  await expect(page.locator(".hero")).toBeVisible();
});

test("Plasma facial, buscador, valoración médica y WhatsApp", async ({
  page,
}) => {
  await page.goto("/tratamientos/faciales");
  await expect(page.locator("article h2").first()).toContainText(
    "Plasma facial",
  );
  const search = page.getByLabel("Buscar tratamiento");
  for (const term of [
    "plasma",
    "PRP",
    "plasma rico en plaquetas",
    "PRP facial",
  ]) {
    await search.fill(term);
    await expect(page.locator("article")).toHaveCount(1);
  }
  await page.locator("article a").click();
  await expect(page).toHaveURL(/plasma-facial$/);
  await expect(page.locator("main")).toContainText("valoración médica previa");
  await page
    .locator(".detail img")
    .evaluate((img: HTMLImageElement) => img.decode());
  await page.screenshot({
    path: "reports/plasma-facial.jpg",
    fullPage: true,
    animations: "disabled",
  });
  await page.locator("main .btn").click();
  await expect(page.locator("#treatment")).toHaveValue("plasma-facial");
  await expect(page.locator("#category")).toHaveValue("faciales");
  const send = await prepare(page, "/agendar?tratamiento=plasma-facial");
  await expect(page.getByRole("note")).toContainText("valoración médica");
  await page.fill("#date", today());
  await page.selectOption("#shift", "Tarde");
  await send.click();
  const text = await message(page);
  expect(text).toContain("valoración médica");
  expect(text).toContain("Plasma facial rico en plaquetas (PRP)");
});
