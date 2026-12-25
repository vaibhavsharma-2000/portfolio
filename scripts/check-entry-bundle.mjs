import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execSync } from 'node:child_process';

const FORBIDDEN_PATTERNS = [
    { label: '@radix-ui/react-dialog', match: /node_modules\/@radix-ui\/react-dialog/ },
    { label: 'sonner', match: /node_modules\/sonner/ },
    { label: 'NotFoundPage', match: /src\/pages\/NotFoundPage\.jsx$/ },
    { label: 'Bridge', match: /src\/sections\/Bridge\.jsx$/ },
    { label: 'Journey', match: /src\/sections\/Journey\.jsx$/ },
    { label: 'WorkCarousel', match: /src\/sections\/WorkCarousel\.jsx$/ },
    { label: 'BentoGrid', match: /src\/sections\/BentoGrid\.jsx$/ },
    { label: 'AIProcess', match: /src\/sections\/AIProcess\.jsx$/ },
    { label: 'Articles', match: /src\/sections\/Articles\.jsx$/ },
    { label: 'ArticleModal', match: /src\/sections\/ArticleModal\.jsx$/ },
    { label: 'Footer', match: /src\/components\/Footer\.jsx$/ },
    { label: 'src/data/caseStudies.js', match: /src\/data\/caseStudies\.js$/ },
    { label: 'src/components/ui/FilterPill.jsx', match: /src\/components\/ui\/FilterPill\.jsx$/ },
    { label: 'src/components/FluidCard.jsx', match: /src\/components\/FluidCard\.jsx$/ },
    { label: 'src/components/a11y/IconLink.jsx', match: /src\/components\/a11y\/IconLink\.jsx$/ },
];

const skipBuild = process.argv.includes('--no-build');

if (!skipBuild) {
    execSync('npx vite build --sourcemap', { stdio: 'inherit' });
}

const distDir = path.resolve(process.cwd(), 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');
if (!fs.existsSync(indexHtmlPath)) {
    console.error('ERROR: Could not find dist/index.html.');
    process.exit(1);
}

const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
const scriptMatch = indexHtml.match(/<script[^>]+type="module"[^>]+src="\/?(assets\/[^"]+\.js)"/);

if (!scriptMatch) {
    console.error('ERROR: Could not find module entry script in dist/index.html.');
    process.exit(1);
}

const entryRelPath = scriptMatch[1];
const entryPath = path.join(distDir, entryRelPath);
const mapPath = `${entryPath}.map`;

if (!fs.existsSync(mapPath)) {
    console.error(`ERROR: Sourcemap not found at ${mapPath}. Run with vite build --sourcemap.`);
    process.exit(1);
}

const rawBuf = fs.readFileSync(entryPath);
const gzipBuf = zlib.gzipSync(rawBuf, { level: 9 });
const sourceMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
const normalizedSources = (sourceMap.sources || []).map((src) => src.replace(/\\/g, '/'));

const violations = [];
for (const { label, match } of FORBIDDEN_PATTERNS) {
    const matchedSources = normalizedSources.filter((src) => match.test(src));
    if (matchedSources.length > 0) {
        violations.push({ label, matchedSources });
    }
}

console.log(`Entry chunk: dist/${entryRelPath}`);
console.log(`Raw size:    ${(rawBuf.length / 1000).toFixed(2)} kB (${rawBuf.length} bytes)`);
console.log(`Gzip (lvl9): ${(gzipBuf.length / 1000).toFixed(2)} kB (${gzipBuf.length} bytes)`);

if (violations.length > 0) {
    console.error('\nFAIL: Forbidden modules found in initial entry chunk:');
    for (const v of violations) {
        console.error(`  - ${v.label}: ${v.matchedSources.slice(0, 3).join(', ')}`);
    }
    process.exit(1);
}

console.log('\nPASS: Zero forbidden below-the-fold, dialog, sonner, or 404 modules in entry chunk.');
