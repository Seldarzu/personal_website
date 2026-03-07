try {
  const puppeteer = require("puppeteer");

  (async () => {
    try {
      const url = process.argv[2] || "http://localhost:3000/?pdf=1&lang=en";
      const out = process.argv[3] || "portfolio.pdf";

      console.log("Starting PDF generation (Final Script)...");

      const browser = await puppeteer.launch({
        headless: "new",
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
      });

      const page = await browser.newPage();
      page.on('console', msg => console.log('PAGE LOG:', msg.text()));
      await page.setViewport({ width: 1200, height: 1697, deviceScaleFactor: 2 });

      console.log(`Navigating to ${url} ...`);
      await page.goto(url, { waitUntil: "networkidle0" }).catch(e => {
        console.error("Navigation failed:", e.message);
        throw e;
      });

      console.log("Waiting exactly 35 seconds for the first page Hero animations to finish...");
      await new Promise(r => setTimeout(r, 35000));

      // Ensure hydration + fonts
      await page.evaluate(() => document.fonts && document.fonts.ready);

      // Use screen styles (we want screenshot-like PDF)
      await page.emulateMediaType("screen");

      // Scroll to bottom and back up to trigger Framer Motion whileInView animations
      console.log("Scrolling to trigger animations...");
      await page.evaluate(async () => {
        await new Promise((resolve) => {
          let totalHeight = 0;
          const distance = 400;
          const maxScrolls = 25; // Define max iterations
          let scrolls = 0;
          const timer = setInterval(() => {
            const scrollHeight = document.body.scrollHeight;
            window.scrollBy(0, distance);
            totalHeight += distance;
            scrolls++;
            if (totalHeight >= scrollHeight || scrolls >= maxScrolls) {
              clearInterval(timer);
              resolve();
            }
          }, 100); // 2.5 seconds max scroll animation time
        });
        window.scrollTo(0, 0);
      });

      // Force print colors/backgrounds (but keep backgrounds)
      await page.addStyleTag({
        content: `
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          /* We keep animations for the background but disable transitions for stability */
          *, *::before, *::after { transition: none !important; }
          /* Ensure WebGL background is not hidden */
          .pdf-mode canvas { display: block !important; opacity: 1 !important; }
        `,
      });

      // PDF-mode specific stabilization: preserve layout but allow filters
      await page.addStyleTag({
        content: `
          .pdf-mode [data-pdf-no-fixed="true"] { position: absolute !important; }
          /* backdrop-filter is handled in globals.css now */
        `,
      });

      // Increase stabilization wait for WebGL background and gradients
      console.log("Waiting for background and effects to stabilize...");
      await new Promise(r => setTimeout(r, 4000));

      // Read hero image as base64 to ensure it loads instantly before PDF capture
      const fs = require('fs');
      const path = require('path');
      const firstPagePath = path.join(__dirname, '../../first_page.png');
      let firstPageSrc = '';
      if (fs.existsSync(firstPagePath)) {
        console.log("Found first_page.png, converting to base64 for instant render...");
        firstPageSrc = 'data:image/png;base64,' + fs.readFileSync(firstPagePath).toString('base64');
      } else {
        console.log("Could not find first_page.png at " + firstPagePath);
      }

      // 🚨 HARD OVERRIDE: Guarantee Custom Full Page First Page ONLY (Bleed)
      console.log("Injecting first_page.png as full-bleed cover and hiding marquee...");
      await page.addStyleTag({
        content: `
          @page :first { margin: 0 !important; }
          @page { margin: 12mm 10mm; }
          .pdf-mode header, .pdf-mode nav { display: block !important; }
          /* Ensure the first page section has no extra padding/offsets */
          .pdf-mode #home { 
            position: relative !important;
            width: 100vw !important;
            height: 100vh !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: hidden !important;
          }
        `
      });

      await page.evaluate((imgSrc) => {
        const homeSection = document.querySelector('section#home');
        if (homeSection) {
          homeSection.innerHTML = `
            <div style="
              width: 100%;
              height: 100%;
              background: black;
              display: block;
            ">
              <img src="${imgSrc}" style="
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
              " />
            </div>
          `;
          homeSection.style.setProperty('page-break-after', 'always', 'important');

          // Hide header/nav ONLY on first page if they exist
          const header = document.querySelector('header');
          const nav = document.querySelector('nav');
          if (header) header.style.setProperty('display', 'none', 'important');
          if (nav) nav.style.setProperty('display', 'none', 'important');
        }

        // Hide the Tech Logo Marquee entirely in PDF as requested before
        const marquee = document.querySelector('section[aria-label="Technologies I use"]');
        if (marquee) {
          marquee.style.setProperty('display', 'none', 'important');
        }

        // Ensure other pages return to standard look logic
        // We'll let the CSS handle the standard display: block for them
      }, firstPageSrc);

      // Debug screenshot to verify backgrounds are present
      console.log("Generating debug screenshot...");
      await page.screenshot({ path: "debug_pdf_mode.png", fullPage: true });

      console.log("Generating portfolio.pdf (CSS controlled margins)...");
      await page.pdf({
        path: out,
        format: "A4",
        landscape: false,
        printBackground: true,
        preferCSSPageSize: true, // Crucial for @page :first to work
        timeout: 0,
        margin: { top: 0, right: 0, bottom: 0, left: 0 }, // Handled by CSS to avoid overrides
      });

      await browser.close();
      console.log("✅ PDF created:", out);
      console.log("🧪 Debug screenshot:", "debug_pdf_mode.png");
    } catch (innerError) {
      console.error("CRITICAL ERROR during PDF generation:", innerError);
      process.exit(1);
    }
  })();
} catch (outerError) {
  console.error("FATAL ERROR loading dependencies:", outerError);
  process.exit(1);
}
