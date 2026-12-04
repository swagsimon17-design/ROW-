import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";

const pageUrl = new URL("./index.html", import.meta.url).href;
const screenshotPath = fileURLToPath(new URL("./proof/count-3.png", import.meta.url));

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  await page.goto(pageUrl);

  const count = page.locator("#count");
  const add = page.getByRole("button", { name: "Add 1", exact: true });
  const reset = page.getByRole("button", { name: "Reset", exact: true });

  async function step(name, action, expected) {
    try {
      await action();
      const shown = (await count.innerText()).trim();
      if (shown !== expected) {
        throw new Error(`expected #count to show "${expected}", but it shows "${shown}"`);
      }
    } catch (error) {
      throw new Error(`FAIL ${name}: ${error.message}`);
    }
    console.log(`PASS ${name}: #count shows "${expected}"`);
  }

  await step("step 1, page loads", async () => {}, "0");
  await step("step 2, click Add 1 three times", async () => {
    for (let i = 0; i < 3; i++) await add.click();
  }, "3");
  await page.screenshot({ path: screenshotPath });
  console.log(`Saved screenshot at count 3 to ${screenshotPath}`);
  await step("step 3, click Reset", () => reset.click(), "0");
  await step("step 4, click Add 1 once more", () => add.click(), "1");

  console.log("All 4 steps passed.");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
