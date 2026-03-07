const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto('http://localhost:3000/?pdf=1&lang=en', { waitUntil: 'networkidle0' });

    // Wait for 2 seconds
    await new Promise(r => setTimeout(r, 2000));

    const h1Info = await page.evaluate(() => {
        const el = document.querySelector('h1.hero-title');
        if (!el) return 'Element not found';
        const computed = window.getComputedStyle(el);
        const rect = el.getBoundingClientRect();

        // Also check spans inside
        const spans = Array.from(el.querySelectorAll('span')).map(span => {
            const sComp = window.getComputedStyle(span);
            return {
                text: span.innerText,
                opacity: sComp.opacity,
                display: sComp.display,
                visibility: sComp.visibility,
                transform: sComp.transform
            };
        });

        return {
            text: el.innerText,
            opacity: computed.opacity,
            display: computed.display,
            visibility: computed.visibility,
            color: computed.color,
            transform: computed.transform,
            zIndex: computed.zIndex,
            top: computed.top,
            position: computed.position,
            boundingClientRect: rect,
            spans: spans
        };
    });
    console.dir(h1Info, { depth: null });
    await browser.close();
})();
