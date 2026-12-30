// Prints the two résumé pages to PDF with the Edge or Chrome already on the computer.
// Usage: npm run resume   (it builds the site first)
import { execFile } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { build, preview } from 'astro';

// Not execFileSync: the preview server runs in this process and must stay free to answer.
const run = promisify(execFile);

const browsers = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];
const browser = browsers.find((path) => path && existsSync(path));
if (!browser) throw new Error('Edge or Chrome was not found. Set BROWSER_PATH to its full path.');

const base = process.env.BASE_PATH ?? '/';
await build({ logLevel: 'error' });
const server = await preview({ logLevel: 'error', server: { port: 4391, host: '127.0.0.1' } });
const profileDir = mkdtempSync(join(tmpdir(), 'resume-'));

try {
  for (const dir of ['public/resume', 'dist/resume']) mkdirSync(dir, { recursive: true });
  for (const [path, code] of [['resume/', 'EN'], ['ar/resume/', 'AR']]) {
    const file = `Ibrahim-Al-Buqairat-${code}.pdf`;
    await run(browser, [
      '--headless=new',
      '--disable-gpu',
      `--user-data-dir=${profileDir}`,
      '--no-pdf-header-footer',
      `--print-to-pdf=${resolve('public/resume', file)}`,
      `http://127.0.0.1:${server.port}${base}${path}`,
    ], { timeout: 60_000 });
    copyFileSync(join('public/resume', file), join('dist/resume', file));
    console.log(`public/resume/${file}`);
  }
} finally {
  await server.stop();
  rmSync(profileDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
process.exit(0);
