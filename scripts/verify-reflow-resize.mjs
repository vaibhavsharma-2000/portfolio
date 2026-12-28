import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { chromium } from 'playwright-core';

const ROUTES = [
    '/',
    '/work/verity',
    '/work/animind',
    '/work/brewquest',
    '/work/teamviewer',
];

const MODES = [
    {
        name: 'baseline-1280',
        viewport: { width: 1280, height: 800 },
        css: '',
    },
    {
        name: 'resize-200',
        viewport: { width: 1280, height: 800 },
        css: 'html { font-size: 200% !important; }',
    },
    {
        name: 'reflow-320',
        viewport: { width: 320, height: 800 },
        css: '',
    },
    {
        name: 'text-spacing',
        viewport: { width: 1280, height: 800 },
        css: `
            * {
                line-height: 1.5 !important;
                letter-spacing: 0.12em !important;
                word-spacing: 0.16em !important;
            }
            p {
                margin-bottom: 2em !important;
            }
        `,
    },
];

function findChromiumExecutable() {
    if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH && fs.existsSync(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH)) {
        return process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
    }

    const candidates = [
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser',
    ];

    for (const candidate of candidates) {
        if (fs.existsSync(candidate)) {
            return candidate;
        }
    }

    const playwrightCacheDirs = [
        path.join(os.homedir(), '.cache', 'ms-playwright'),
        '/opt/ms-playwright',
    ];

    for (const cacheDir of playwrightCacheDirs) {
        if (!fs.existsSync(cacheDir)) continue;
        const entries = fs.readdirSync(cacheDir).filter((d) => d.startsWith('chromium-'));
        for (const entry of entries) {
            const linux64 = path.join(cacheDir, entry, 'chrome-linux64', 'chrome');
            const linux = path.join(cacheDir, entry, 'chrome-linux', 'chrome');
            if (fs.existsSync(linux64)) return linux64;
            if (fs.existsSync(linux)) return linux;
        }
    }

    return undefined;
}

function getFreePort() {
    return new Promise((resolve, reject) => {
        const server = net.createServer();
        server.unref();
        server.on('error', reject);
        server.listen(0, '127.0.0.1', () => {
            const { port } = server.address();
            server.close(() => resolve(port));
        });
    });
}

async function waitForServer(url, timeoutMs = 20000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
        try {
            const res = await fetch(url);
            if (res.ok) return;
        } catch {
            // retry
        }
        await new Promise((r) => setTimeout(r, 250));
    }
    throw new Error(`Timed out waiting for server at ${url}`);
}

async function startPreviewServer() {
    if (process.env.BASE_URL) {
        return { baseUrl: process.env.BASE_URL, stop: async () => {} };
    }

    const distDir = path.resolve(process.cwd(), 'dist');
    if (!fs.existsSync(distDir)) {
        throw new Error('dist/ directory not found. Run `npm run build` before `npm run test:a11y-reflow`.');
    }

    const port = await getFreePort();
    const baseUrl = `http://127.0.0.1:${port}`;
    const child = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
        stdio: 'ignore',
        env: process.env,
    });

    await waitForServer(baseUrl);

    return {
        baseUrl,
        stop: async () => {
            if (!child.killed) {
                child.kill('SIGTERM');
            }
        },
    };
}

async function auditPage(page) {
    return page.evaluate(() => {
        const TOLERANCE = 2;
        const MIN_INLINE_CONTAINER_WIDTH = 120;
        const horizontalOverflow = Math.max(
            0,
            Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth)
        );

        const isHiddenOrDecorative = (el) => {
            let cur = el;
            while (cur && cur !== document.body) {
                const style = window.getComputedStyle(cur);
                if (
                    style.display === 'none' ||
                    style.visibility === 'hidden' ||
                    parseFloat(style.opacity) === 0 ||
                    cur.getAttribute('aria-hidden') === 'true' ||
                    cur.classList.contains('sr-only') ||
                    cur.hasAttribute('data-allow-truncate') ||
                    cur.hasAttribute('data-marquee') ||
                    cur.classList.contains('leaflet-pane') ||
                    cur.classList.contains('leaflet-control-container') ||
                    cur.classList.contains('react-flow')
                ) {
                    return true;
                }
                cur = cur.parentElement;
            }
            return false;
        };

        const isInteractive = (el) => {
            const tag = el.tagName.toLowerCase();
            return tag === 'button' || tag === 'a' || el.getAttribute('role') === 'button';
        };

        const hasDirectText = (el) => {
            for (const node of el.childNodes) {
                if (node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0) {
                    return true;
                }
            }
            return false;
        };

        const describeEl = (el) => {
            const tag = el.tagName.toLowerCase();
            const text = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
            return `${tag}("${text}")`;
        };

        const clippedText = [];
        const clippedControls = [];
        const containerIssues = [];

        const candidates = document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, li, a, button, [role="button"]');

        for (const el of candidates) {
            if (isHiddenOrDecorative(el)) continue;

            const interactive = isInteractive(el);
            if (!interactive && !hasDirectText(el)) continue;

            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;

            const style = window.getComputedStyle(el);
            const clipsSelfX = style.overflowX === 'hidden' || style.overflowX === 'clip';
            const clipsSelfY = style.overflowY === 'hidden' || style.overflowY === 'clip';

            let clipReason = null;

            // Check self-clipping / text-overflow truncation
            if (clipsSelfX && el.scrollWidth > el.clientWidth + TOLERANCE) {
                clipReason = `self-x overflow (${Math.round(el.scrollWidth - el.clientWidth)}px)`;
            } else if (clipsSelfY && el.scrollHeight > el.clientHeight + TOLERANCE) {
                clipReason = `self-y overflow (${Math.round(el.scrollHeight - el.clientHeight)}px)`;
            }

            // Check ancestor clipping
            if (!clipReason) {
                let ancestor = el.parentElement;
                while (ancestor && ancestor !== document.body && ancestor !== document.documentElement) {
                    const aStyle = window.getComputedStyle(ancestor);
                    const aRect = ancestor.getBoundingClientRect();

                    if (aRect.width > 0 && aRect.height > 0) {
                        const aClipsX = aStyle.overflowX === 'hidden' || aStyle.overflowX === 'clip';
                        const aClipsY = aStyle.overflowY === 'hidden' || aStyle.overflowY === 'clip';

                        if (aClipsX) {
                            const overRight = rect.right - aRect.right;
                            const overLeft = aRect.left - rect.left;
                            if (overRight > TOLERANCE) {
                                clipReason = `clipped right by ${Math.round(overRight)}px`;
                                break;
                            }
                            if (overLeft > TOLERANCE) {
                                clipReason = `clipped left by ${Math.round(overLeft)}px`;
                                break;
                            }
                        }
                        if (aClipsY) {
                            const overBottom = rect.bottom - aRect.bottom;
                            const overTop = aRect.top - rect.top;
                            if (overBottom > TOLERANCE) {
                                clipReason = `clipped bottom by ${Math.round(overBottom)}px`;
                                break;
                            }
                            if (overTop > TOLERANCE) {
                                clipReason = `clipped top by ${Math.round(overTop)}px`;
                                break;
                            }
                        }
                    }

                    ancestor = ancestor.parentElement;
                }
            }

            if (clipReason) {
                const entry = { element: describeEl(el), reason: clipReason };
                if (interactive) {
                    clippedControls.push(entry);
                } else {
                    clippedText.push(entry);
                }
            }
        }

        // Check visible inline-size query containers for unclipped overflow or collapsed width
        for (const el of document.querySelectorAll('*')) {
            if (isHiddenOrDecorative(el)) continue;

            const style = window.getComputedStyle(el);
            if (!style.containerType || !style.containerType.includes('inline-size')) continue;

            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;

            const reasons = [];
            if (el.scrollWidth > el.clientWidth + TOLERANCE) {
                reasons.push(`overflow (${Math.round(el.scrollWidth - el.clientWidth)}px, clientWidth=${Math.round(el.clientWidth)}px, scrollWidth=${Math.round(el.scrollWidth)}px)`);
            }
            if (rect.width < MIN_INLINE_CONTAINER_WIDTH) {
                reasons.push(`collapsed width (${Math.round(rect.width)}px < ${MIN_INLINE_CONTAINER_WIDTH}px)`);
            }

            if (reasons.length > 0) {
                containerIssues.push({
                    element: describeEl(el),
                    reason: reasons.join('; '),
                });
            }
        }

        return {
            horizontalOverflow,
            clippedText,
            clippedControls,
            containerIssues,
        };
    });
}

async function scrollThroughPage(page) {
    await page.evaluate(async () => {
        const step = 500;
        const maxY = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
        for (let y = 0; y <= maxY; y += step) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 30));
        }
        window.scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 150));
    });
}

async function main() {
    const { baseUrl, stop } = await startPreviewServer();
    const executablePath = findChromiumExecutable();

    const browser = await chromium.launch({
        headless: true,
        executablePath,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    let totalFailures = 0;

    try {
        for (const mode of MODES) {
            const context = await browser.newContext({
                viewport: mode.viewport,
                reducedMotion: 'reduce',
            });
            const page = await context.newPage();

            for (const route of ROUTES) {
                await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
                if (mode.css) {
                    await page.addStyleTag({ content: mode.css });
                }
                await scrollThroughPage(page);
                await page.waitForTimeout(200);

                const result = await auditPage(page);
                const failed =
                    result.horizontalOverflow > 0 ||
                    result.clippedText.length > 0 ||
                    result.clippedControls.length > 0 ||
                    result.containerIssues.length > 0;

                const status = failed ? 'FAIL' : 'PASS';
                console.log(
                    `[${status}] ${mode.name.padEnd(14)} ${route.padEnd(18)} overflow=${result.horizontalOverflow}px textClips=${result.clippedText.length} controlClips=${result.clippedControls.length} containerIssues=${result.containerIssues.length}`
                );

                if (failed) {
                    totalFailures += 1;
                    for (const item of result.clippedControls.slice(0, 10)) {
                        console.log(`   - control:   ${item.element} -> ${item.reason}`);
                    }
                    for (const item of result.clippedText.slice(0, 10)) {
                        console.log(`   - text:      ${item.element} -> ${item.reason}`);
                    }
                    for (const item of result.containerIssues.slice(0, 10)) {
                        console.log(`   - container: ${item.element} -> ${item.reason}`);
                    }
                }
            }

            await context.close();
        }
    } finally {
        await browser.close();
        await stop();
    }

    if (totalFailures > 0) {
        console.error(`\nReflow/resize audit failed in ${totalFailures} route/mode check(s).`);
        process.exit(1);
    }

    console.log('\nAll 20 route/mode reflow & text-resize checks passed with 0 clipping and 0px horizontal overflow.');
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
