const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    console.log("Starting screenshot generation...");
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();

    // Set viewport to desktop size
    await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });

    console.log("Navigating to http://localhost:3000/?pdf=1 ...");
    await page.goto('http://localhost:3000/?pdf=1', { waitUntil: 'networkidle2', timeout: 60000 });

    // Emulate screen media type to preserve exact web styles
    await page.emulateMediaType('screen');

    await page.evaluateHandle('document.fonts.ready');

    console.log("Waiting for animations and effects to stabilize...");
    await new Promise(r => setTimeout(r, 1500));

    // Generate Screenshot instead of PDF
    const outPath = path.join(__dirname, '..', 'debug_pdf_mode.png');
    console.log(`Exporting screenshot to ${outPath}...`);
    await page.screenshot({
        path: outPath,
        fullPage: true
    });

    console.log("Screenshot successfully generated");
    await browser.close();
})();
