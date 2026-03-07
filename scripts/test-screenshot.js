const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch({ headless: 'new', args: ["--no-sandbox"] });
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto('http://localhost:3000/?pdf=1&lang=en', { waitUntil: 'networkidle0' });

    await new Promise(r => setTimeout(r, 5000));

    try {
        const el = await page.$('h1.hero-title');
        if (el) {
            const box = await el.boundingBox();
            console.log('Bounding box:', box);
            await el.screenshot({ path: 'hero-title.png' });
            console.log('Screenshot saved to hero-title.png');
        } else {
            console.log('Element not found!');
        }
    } catch (e) {
        console.log('Error taking screenshot:', e.message);
    }

    await browser.close();
})();
