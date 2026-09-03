const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

const appUrl = pathToFileURL(path.resolve(__dirname, "..", "index.html")).href;
const artifactDir = path.resolve(__dirname, "artifacts");

async function openApp(page, storage = null, layout = "desktop") {
  await page.goto(appUrl);
  if (storage) {
    await page.evaluate(value => localStorage.setItem("aa_academy_v2", JSON.stringify(value)), storage);
    await page.reload();
  }
  const layoutChoice = page.locator(`[data-pick-layout="${layout}"]`);
  if (await layoutChoice.isVisible()) await layoutChoice.click();
  const infoClose = page.locator("#infoModalClose");
  if (await infoClose.isVisible()) await infoClose.click();
  const tourSkip = page.locator("#tourSkip");
  if (await tourSkip.isVisible()) await tourSkip.click();
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe"
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });

  try {
    fs.mkdirSync(artifactDir, { recursive: true });
    await openApp(page);

    assert.match(await page.locator("#leftDrawerToggle").innerText(), /设置与帮助/);
    assert.match(await page.locator("#rightDrawerToggle").innerText(), /卡片/);
    assert.equal(await page.locator("#replayGuideBtn").count(), 1);
    assert.equal(await page.locator("#releaseNotesBtn").count(), 1);
    assert.equal(await page.locator("#historySettingsBtn").count(), 0);
    assert.equal(await page.locator("#wrongSettingsBtn").count(), 0);
    assert.match(await page.locator(".contact-panel").innerText(), /cz-sol/);
    assert.match(await page.locator(".contact-panel").innerText(), /caiwu557@gmail\.com/);
    assert.equal(await page.locator("#historyBtn").innerText(), "历史战绩");
    assert.equal(await page.locator("#wrongBookBtn").innerText(), "错题库");

    await page.locator("#replayGuideBtn").click();
    assert.match(await page.locator("#tourProgress").innerText(), /1 \/ 7/);
    for (let step = 1; step <= 7; step += 1) {
      assert.equal(await page.locator(".tour-target").count(), 1, `tour step ${step} must highlight one component`);
      if (step < 7) await page.locator("#tourNext").click();
    }
    await page.locator("#tourNext").click();
    assert.equal(await page.locator("#searchInput").count(), 1);
    assert.equal(await page.locator("#bankList .bank-card").count(), 20);

    await page.locator('[data-mode="classification"]').click();
    const expectedClasses = [
      "非极性疏水",
      "极性不带电",
      "酸性",
      "碱性"
    ].sort();
    const labels = (await page.locator("#answerArea .answer-btn b").allTextContents())
      .map(label => label.replace(/^\d+\.\s*/, ""))
      .sort();
    assert.deepEqual(labels, expectedClasses);
    const answerGridColumns = await page.locator("#answerArea .answers").evaluate(el => getComputedStyle(el).gridTemplateColumns.split(" ").length);
    assert.equal(answerGridColumns, 1);
    await page.screenshot({ path: path.join(artifactDir, "classification-desktop.png"), fullPage: true });
    const tyrosine = await page.evaluate(() => {
      const item = aminoAcids.find(candidate => candidate.one === "Y");
      return { polarityClass: item.polarityClass, structureClass: item.structureClass };
    });
    assert.deepEqual(tyrosine, { polarityClass: "极性不带电", structureClass: "芳香族" });
    await assert.doesNotReject(async () => {
      assert.match(await page.locator("#promptText").innerText(), /侧链极性.*电荷/);
    });

    const seen = new Set();
    for (let i = 0; i < 20; i += 1) {
      const prompt = await page.locator("#promptText").innerText();
      seen.add(prompt.split(" · ")[0]);
      await page.locator("#nextBtn").click();
    }
    assert.equal(seen.size, 20, "classification round must contain 20 unique amino acids");

    await page.evaluate(() => {
      localStorage.setItem("aa_academy_v2", JSON.stringify({
        version: 2,
        layoutChosen: true,
        onboardingCompleted: true,
        lastSeenVersion: "0.0.0",
        settings: { layout: "desktop" }
      }));
    });
    await page.reload();
    await page.waitForTimeout(100);
    assert.equal(await page.locator("#infoModal:not(.hidden)").count(), 1);
    assert.match(await page.locator("#infoModal").innerText(), /本次更新/);
    await page.locator("#infoModalClose").click();
    await page.reload();
    assert.equal(await page.locator("#infoModal:not(.hidden)").count(), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true);
    await page.locator("#revealBtn").click();
    await page.locator('[data-card-tab="structure"]').click();
    await page.waitForFunction(() => document.querySelector("#structureBox img")?.naturalWidth > 0);
    const structureLoaded = await page.locator("#structureBox img").evaluate(image => image.naturalWidth > 0);
    assert.equal(structureLoaded, true);
    await page.screenshot({ path: path.join(artifactDir, "desktop-1440x900.png"), fullPage: true });

    const phonePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await openApp(phonePage, null, "phone");
    assert.equal(await phonePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true);
    assert.equal(await phonePage.locator('.phone-dock [data-phone-open="left"]').innerText(), "设置 / 帮助");
    assert.equal(await phonePage.locator('.phone-dock [data-phone-open="right"]').innerText(), "卡片");
    await phonePage.locator('.phone-dock [data-phone-open="left"]').click();
    await phonePage.locator("#replayGuideBtn").click();
    for (let step = 1; step <= 7; step += 1) {
      assert.equal(await phonePage.locator(".tour-target").count(), 1, `phone tour step ${step} must highlight one component`);
      if (step <= 3) {
        assert.equal(await phonePage.locator("body").evaluate(body => body.classList.contains("phone-left-open")), true);
      }
      if (step < 7) await phonePage.locator("#tourNext").click();
    }
    await phonePage.locator("#tourNext").click();
    await phonePage.locator('.phone-dock [data-phone-open="right"]').click();
    await phonePage.waitForTimeout(400);
    assert.equal(await phonePage.locator("body").evaluate(body => body.classList.contains("phone-right-open")), true);
    const drawerRect = await phonePage.locator("#rightDrawer").evaluate(drawer => {
      const rect = drawer.getBoundingClientRect();
      return { left: Math.round(rect.left), right: Math.round(rect.right), width: Math.round(rect.width) };
    });
    assert.deepEqual(drawerRect, { left: 0, right: 390, width: 390 });
    assert.notEqual(
      await phonePage.locator("#rightHome").evaluate(panel => getComputedStyle(panel).backgroundColor),
      "rgb(16, 16, 16)",
      "phone learning drawer must not end in a black empty block"
    );
    await phonePage.screenshot({ path: path.join(artifactDir, "phone-390x844.png"), fullPage: true });
    await phonePage.close();

    assert.deepEqual(errors, []);
    console.log("PASS: AA Academy regression checks");
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(`FAIL: ${error.stack || error.message}`);
  process.exitCode = 1;
});
