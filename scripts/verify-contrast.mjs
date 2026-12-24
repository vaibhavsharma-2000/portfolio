import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { chromium } from 'playwright-core';

const ROUTES = [
  '/',
  '/work/brewquest',
  '/work/animind',
  '/work/verity',
  '/work/teamviewer',
];

const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
];

const PORT = Number(process.env.PREVIEW_PORT || 4173);
const BASE_URL = process.env.BASE_URL || `http://127.0.0.1:${PORT}`;
const SCREENSHOT_DIR = process.env.SCREENSHOT_DIR || '';

function resolveChromePath() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const candidates = [
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return undefined;
}

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server not ready yet
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for preview server at ${url}`);
}

function startPreviewServer() {
  const child = spawn(
    process.execPath,
    ['./node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort', '--host', '127.0.0.1'],
    {
      stdio: ['ignore', 'ignore', 'pipe'],
      env: { ...process.env },
    }
  );
  child.stderr.on('data', (chunk) => {
    const msg = chunk.toString();
    if (msg.toLowerCase().includes('error')) {
      process.stderr.write(`[vite preview] ${msg}`);
    }
  });
  return child;
}

async function scrollThroughPage(page) {
  const totalHeight = await page.evaluate(() => document.body.scrollHeight);
  const step = 800;
  for (let y = 0; y <= totalHeight; y += step) {
    await page.evaluate((pos) => window.scrollTo(0, pos), y);
    await page.waitForTimeout(80);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1000);
}

async function auditRouteContrast(page) {
  return page.evaluate(() => {
    function parseRgba(str) {
      if (!str || str === 'transparent' || str === 'none') {
        return { r: 0, g: 0, b: 0, a: 0 };
      }
      const m = str.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,/\s]+([\d.]+%?))?\s*\)/i);
      if (!m) return { r: 0, g: 0, b: 0, a: 0 };
      let a = 1;
      if (m[4] !== undefined) {
        a = m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
      }
      return {
        r: Math.round(parseFloat(m[1])),
        g: Math.round(parseFloat(m[2])),
        b: Math.round(parseFloat(m[3])),
        a: Math.max(0, Math.min(1, a)),
      };
    }

    function compositeOver(fg, bg) {
      const a = fg.a + bg.a * (1 - fg.a);
      if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
      return {
        r: Math.round((fg.r * fg.a + bg.r * bg.a * (1 - fg.a)) / a),
        g: Math.round((fg.g * fg.a + bg.g * bg.a * (1 - fg.a)) / a),
        b: Math.round((fg.b * fg.a + bg.b * bg.a * (1 - fg.a)) / a),
        a,
      };
    }

    function relativeLuminance({ r, g, b }) {
      const toLinear = (c) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
    }

    function contrastRatio(c1, c2) {
      const l1 = relativeLuminance(c1);
      const l2 = relativeLuminance(c2);
      const lighter = Math.max(l1, l2);
      const darker = Math.min(l1, l2);
      return (lighter + 0.05) / (darker + 0.05);
    }

    function isHiddenOrAriaHidden(el) {
      let cur = el;
      let cumulativeOpacity = 1;
      while (cur && cur.nodeType === 1) {
        if (cur.getAttribute('aria-hidden') === 'true') return { hidden: true, opacity: 0 };
        const style = getComputedStyle(cur);
        if (style.display === 'none' || style.visibility === 'hidden') {
          return { hidden: true, opacity: 0 };
        }
        const op = parseFloat(style.opacity);
        if (!Number.isNaN(op)) cumulativeOpacity *= op;
        if (cumulativeOpacity <= 0.02) return { hidden: true, opacity: 0 };
        // Clip-hidden (e.g. sr-only)
        if (style.clip === 'rect(0px, 0px, 0px, 0px)' || style.clipPath === 'inset(50%)') {
          return { hidden: true, opacity: 0 };
        }
        cur = cur.parentElement;
      }
      return { hidden: false, opacity: cumulativeOpacity };
    }

    function getEffectiveBackground(el) {
      const chain = [];
      let cur = el;
      while (cur && cur.nodeType === 1) {
        chain.push(cur);
        cur = cur.parentElement;
      }
      chain.reverse();
      // Default dark canvas base
      let bg = { r: 10, g: 10, b: 10, a: 1 };
      for (const node of chain) {
        const style = getComputedStyle(node);
        const parsed = parseRgba(style.backgroundColor);
        if (parsed.a > 0) {
          bg = compositeOver(parsed, bg);
        }
      }
      return bg;
    }

    function describeElement(el) {
      const tag = el.tagName.toLowerCase();
      const id = el.id ? `#${el.id}` : '';
      const cls = typeof el.className === 'string' && el.className.trim()
        ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.')
        : '';
      return `${tag}${id}${cls}`;
    }

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const seenElements = new Set();
    let checked = 0;
    let minRatio = 21;
    const failures = [];

    let textNode;
    while ((textNode = walker.nextNode())) {
      const text = textNode.nodeValue?.trim();
      if (!text) continue;
      // Ignore pure emoji / single punctuation glyphs
      if (/^[\p{Emoji}\p{Symbol}\p{Punctuation}\s]+$/u.test(text)) continue;

      const el = textNode.parentElement;
      if (!el || seenElements.has(el)) continue;
      if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'TITLE'].includes(el.tagName)) continue;

      const vis = isHiddenOrAriaHidden(el);
      if (vis.hidden) continue;

      const rect = el.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) continue;

      const style = getComputedStyle(el);
      // Skip gradient text clip (background-clip: text with transparent fill)
      const webkitClip = style.webkitBackgroundClip || style.backgroundClip;
      if (webkitClip === 'text' && parseRgba(style.color).a === 0) continue;

      seenElements.add(el);
      checked++;

      const rawFg = parseRgba(style.color);
      const effectiveBg = getEffectiveBackground(el);
      const fgWithOpacity = {
        r: rawFg.r,
        g: rawFg.g,
        b: rawFg.b,
        a: rawFg.a * vis.opacity,
      };
      const effectiveFg = compositeOver(fgWithOpacity, effectiveBg);

      const fontSize = parseFloat(style.fontSize) || 16;
      const fontWeight = parseInt(style.fontWeight, 10) || 400;
      const isLarge = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700);
      const threshold = isLarge ? 3.0 : 4.5;

      const ratio = contrastRatio(effectiveFg, effectiveBg);
      if (ratio < minRatio) minRatio = ratio;

      if (ratio < threshold) {
        failures.push({
          selector: describeElement(el),
          text: text.slice(0, 60),
          ratio: Number(ratio.toFixed(2)),
          threshold,
          fontSize: Number(fontSize.toFixed(1)),
          fontWeight,
          fg: `rgb(${effectiveFg.r},${effectiveFg.g},${effectiveFg.b})`,
          bg: `rgb(${effectiveBg.r},${effectiveBg.g},${effectiveBg.b})`,
          opacity: Number(vis.opacity.toFixed(2)),
        });
      }
    }

    return {
      checked,
      minRatio: Number(minRatio.toFixed(2)),
      failures,
    };
  });
}

async function main() {
  let server = null;
  let browser = null;

  try {
    if (!process.env.BASE_URL) {
      server = startPreviewServer();
      await waitForServer(BASE_URL);
    }

    const executablePath = resolveChromePath();
    browser = await chromium.launch({
      headless: true,
      executablePath,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    if (SCREENSHOT_DIR) {
      fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
    }

    let totalFailures = 0;
    const summaryRows = [];

    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();

      for (const route of ROUTES) {
        const url = `${BASE_URL}${route}`;
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 });
        await page.waitForTimeout(500);
        await scrollThroughPage(page);

        const result = await auditRouteContrast(page);
        totalFailures += result.failures.length;

        summaryRows.push({
          route,
          viewport: `${vp.name} (${vp.width}x${vp.height})`,
          checked: result.checked,
          minRatio: result.minRatio,
          failures: result.failures.length,
        });

        if (SCREENSHOT_DIR) {
          const slug = route === '/' ? 'home' : route.replace(/^\/work\//, '');
          await page.screenshot({
            path: `${SCREENSHOT_DIR}/${slug}-${vp.name}.png`,
            fullPage: false,
          });
        }

        if (result.failures.length > 0) {
          console.error(`\n[FAIL] ${route} @ ${vp.name} (${result.failures.length} failures):`);
          for (const f of result.failures.slice(0, 15)) {
            console.error(
              `  - ${f.ratio}:1 (< ${f.threshold}:1) | ${f.fg} on ${f.bg} (op:${f.opacity}, ${f.fontSize}px/${f.fontWeight}) | ${f.selector} | "${f.text}"`
            );
          }
          if (result.failures.length > 15) {
            console.error(`  ... and ${result.failures.length - 15} more`);
          }
        }
      }

      await context.close();
    }

    console.log('\n=== WCAG AA Contrast Audit Summary ===');
    console.table(summaryRows);

    if (totalFailures > 0) {
      console.error(`\nContrast audit FAILED with ${totalFailures} WCAG AA violation(s).`);
      process.exitCode = 1;
    } else {
      console.log('\nContrast audit PASSED: 0 WCAG AA violations across all 5 routes at desktop & mobile viewports.');
    }
  } finally {
    if (browser) await browser.close();
    if (server && !server.killed) {
      server.kill('SIGTERM');
    }
  }
}

main()
  .then(() => process.exit(process.exitCode || 0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
