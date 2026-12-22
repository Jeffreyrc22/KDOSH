import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";
import fs from "node:fs";
fs.mkdirSync("reports", { recursive: true });
const chrome = await launch({
  chromeFlags: ["--headless", "--disable-extensions", "--no-first-run"],
});
try {
  for (const mode of ["mobile", "desktop"]) {
    const result = await lighthouse(
      process.env.TEST_URL || "http://localhost:3000/",
      {
        port: chrome.port,
        output: "html",
        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
        ...(mode === "desktop"
          ? {
              formFactor: "desktop",
              screenEmulation: {
                mobile: false,
                width: 1440,
                height: 900,
                deviceScaleFactor: 1,
                disabled: false,
              },
              throttlingMethod: "provided",
            }
          : {}),
      },
    );
    fs.writeFileSync("reports/lighthouse-" + mode + ".html", result.report);
    const { lhr } = result;
    if (lhr.runtimeError) throw new Error(lhr.runtimeError.message);
    fs.writeFileSync("reports/" + mode + ".json", JSON.stringify(lhr));
    console.log(
      mode,
      Object.fromEntries(
        Object.entries(lhr.categories).map(([key, v]) => [
          key,
          Math.round(v.score * 100),
        ]),
      ),
    );
    console.log(
      lhr.runWarnings,
      Object.values(lhr.audits)
        .filter((a) => a.score !== null && a.score < 0.9)
        .map((a) => [a.id, a.displayValue]),
    );
  }
} finally {
  await chrome.kill();
}
