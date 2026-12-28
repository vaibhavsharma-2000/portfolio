import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { chromium } from 'playwright-core';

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
        throw new Error('dist/ directory not found. Run `npm run build` before `npm run test:scroll-hash`.');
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

const TEST_CASES = [
    { path: '/#%', expectScrollTarget: null, description: 'malformed incomplete percent hash on home' },
    { path: '/#%2', expectScrollTarget: null, description: 'malformed single-hex percent hash on home' },
    { path: '/#%E0%A4%A', expectScrollTarget: null, description: 'malformed UTF-8 sequence hash on home' },
    { path: '/work/brewquest#%', expectScrollTarget: null, description: 'malformed percent hash on case study route' },
    { path: '/work/brewquest#%E0%A4%A', expectScrollTarget: null, description: 'malformed UTF-8 hash on case study route' },
    { path: '/#', expectScrollTarget: null, description: 'empty hash on home' },
    { path: '/#nonexistent-section', expectScrollTarget: null, description: 'nonexistent hash target on home' },
    { path: '/#work', expectScrollTarget: 'work', description: 'valid #work hash on home' },
    { path: '/#contact', expectScrollTarget: 'contact', description: 'valid #contact hash on home' },
    { path: '/#%77ork', expectScrollTarget: 'work', description: 'valid percent-encoded #%77ork hash on home' },
];

async function main() {
    const { baseUrl, stop } = await startPreviewServer();
    const executablePath = findChromiumExecutable();

    const browser = await chromium.launch({
        headless: true,
        executablePath,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    let failures = 0;

    try {
        for (const testCase of TEST_CASES) {
            const context = await browser.newContext({
                viewport: { width: 1280, height: 800 },
                reducedMotion: 'reduce',
            });
            const page = await context.newPage();
            const pageErrors = [];
            page.on('pageerror', (err) => pageErrors.push(`${err.name}: ${err.message}`));

            await page.goto(`${baseUrl}${testCase.path}`, { waitUntil: 'domcontentloaded' });
            await page.waitForTimeout(800);

            const metrics = await page.evaluate((targetId) => {
                const root = document.getElementById('root');
                const rootLen = root ? root.innerHTML.trim().length : -1;
                const scrollY = Math.round(window.scrollY);
                let targetTop = null;
                let targetExists = false;
                if (targetId) {
                    const el = document.getElementById(targetId);
                    if (el) {
                        targetExists = true;
                        targetTop = Math.round(el.getBoundingClientRect().top);
                    }
                }
                return { rootLen, scrollY, targetExists, targetTop };
            }, testCase.expectScrollTarget);

            const errors = [];
            if (pageErrors.length > 0) {
                errors.push(`pageerrors=[${pageErrors.join('; ')}]`);
            }
            if (metrics.rootLen <= 0) {
                errors.push(`#root unmounted or empty (len=${metrics.rootLen})`);
            }
            if (testCase.expectScrollTarget) {
                if (!metrics.targetExists) {
                    errors.push(`target #${testCase.expectScrollTarget} not found`);
                } else if (metrics.scrollY <= 0) {
                    errors.push(`expected scroll to #${testCase.expectScrollTarget} (scrollY=${metrics.scrollY})`);
                }
            } else if (metrics.scrollY !== 0) {
                errors.push(`expected scrollY=0, got ${metrics.scrollY}`);
            }

            const status = errors.length === 0 ? 'PASS' : 'FAIL';
            console.log(
                `[${status}] ${testCase.path.padEnd(28)} rootLen=${metrics.rootLen} scrollY=${metrics.scrollY} errors=${pageErrors.length}`
            );

            if (errors.length > 0) {
                failures += 1;
                for (const err of errors) {
                    console.error(`   - ${err}`);
                }
            }

            await context.close();
        }
    } finally {
        await browser.close();
        await stop();
    }

    if (failures > 0) {
        console.error(`\nScrollManager hash verification failed in ${failures} case(s).`);
        process.exit(1);
    }

    console.log(`\nAll ${TEST_CASES.length} ScrollManager hash verification checks passed.`);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
