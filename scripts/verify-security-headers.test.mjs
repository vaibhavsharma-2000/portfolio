import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const vercelConfigPath = path.resolve(__dirname, '..', 'vercel.json');

function loadVercelConfig() {
    const raw = fs.readFileSync(vercelConfigPath, 'utf8');
    return JSON.parse(raw);
}

function getGlobalHeaders(config) {
    const globalRule = config.headers?.find((rule) => rule.source === '/(.*)');
    assert.ok(globalRule, 'Expected a global header rule for source "/(.*)" in vercel.json');
    assert.ok(Array.isArray(globalRule.headers), 'Expected headers array on global rule');
    return new Map(globalRule.headers.map((header) => [header.key.toLowerCase(), header.value]));
}

test('vercel.json configures Strict-Transport-Security on all routes', () => {
    const config = loadVercelConfig();
    const headers = getGlobalHeaders(config);

    const hsts = headers.get('strict-transport-security');
    assert.ok(hsts, 'Expected Strict-Transport-Security header to be defined');

    const directives = hsts
        .split(';')
        .map((part) => part.trim())
        .filter(Boolean);

    const maxAgeDirective = directives.find((d) => /^max-age=\d+$/i.test(d));
    assert.ok(maxAgeDirective, `Expected numeric max-age directive in "${hsts}"`);
    const maxAgeSeconds = Number(maxAgeDirective.split('=')[1]);
    assert.ok(
        maxAgeSeconds >= 63072000,
        `Expected max-age >= 63072000 (2 years), got ${maxAgeSeconds}`
    );

    assert.ok(
        directives.some((d) => d.toLowerCase() === 'includesubdomains'),
        `Expected includeSubDomains directive in "${hsts}"`
    );
    assert.ok(
        !directives.some((d) => d.toLowerCase() === 'preload'),
        `Did not expect preload directive before all subdomains are verified HTTPS-ready: "${hsts}"`
    );
});

test('vercel.json Content-Security-Policy includes upgrade-insecure-requests and preserves existing directives', () => {
    const config = loadVercelConfig();
    const headers = getGlobalHeaders(config);

    const csp = headers.get('content-security-policy');
    assert.ok(csp, 'Expected Content-Security-Policy header to be defined');

    const directives = csp
        .split(';')
        .map((part) => part.trim())
        .filter(Boolean);

    assert.ok(
        directives.includes('upgrade-insecure-requests'),
        'Expected upgrade-insecure-requests directive in Content-Security-Policy'
    );
    assert.ok(directives.includes("default-src 'self'"));
    assert.ok(directives.includes("frame-ancestors 'none'"));
    assert.ok(directives.includes("object-src 'none'"));
    assert.ok(directives.includes("base-uri 'self'"));
    assert.ok(directives.includes("form-action 'self'"));
});

test('vercel.json preserves existing security headers and SPA rewrite rule', () => {
    const config = loadVercelConfig();
    const headers = getGlobalHeaders(config);

    assert.equal(headers.get('x-frame-options'), 'DENY');
    assert.equal(headers.get('x-content-type-options'), 'nosniff');
    assert.equal(headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
    assert.equal(headers.get('permissions-policy'), 'camera=(), microphone=(), geolocation=()');

    const spaRewrite = config.rewrites?.find(
        (rule) => rule.source === '/((?!api/).*)' && rule.destination === '/index.html'
    );
    assert.ok(spaRewrite, 'Expected SPA rewrite rule for non-API routes to remain intact');
});
