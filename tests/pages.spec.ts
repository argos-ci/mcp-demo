import { join } from "node:path";
import { pathToFileURL } from "node:url";

import { argosScreenshot } from "@argos-ci/playwright";
import { test } from "@playwright/test";

const pages = ["index", "pricing", "signup", "dashboard", "settings"];

for (const name of pages) {
  test(name, async ({ page }) => {
    const file = join(import.meta.dirname, "..", "site", `${name}.html`);
    await page.goto(pathToFileURL(file).href);
    await argosScreenshot(page, name === "index" ? "home" : name);
  });
}
