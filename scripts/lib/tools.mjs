// Finds Playwright, axe-core and Chromium. Nothing here installs anything.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { REPO_ROOT } from './catalog.mjs';

export function installCommand(toolsDir) {
  const script = path.join(REPO_ROOT, 'scripts', 'tools-install.mjs');
  return toolsDir ? `node "${script}" --tools-dir "${toolsDir}"` : `node "${script}"`;
}

// Where to look, in order: the --tools-dir folder, then this repository's node_modules and .tools/browsers.
export function toolLocations(toolsDir) {
  const locations = [];
  if (toolsDir) locations.push({ label: `tools folder ${toolsDir}`, packageRoot: toolsDir, browsersPath: path.join(toolsDir, 'browsers') });
  locations.push({ label: 'caliper folder', packageRoot: REPO_ROOT, browsersPath: path.join(REPO_ROOT, '.tools', 'browsers') });
  return locations;
}

function packageDir(location, name) {
  return path.join(location.packageRoot, 'node_modules', name);
}

function packageVersion(location, name) {
  return JSON.parse(readFileSync(path.join(packageDir(location, name), 'package.json'), 'utf8')).version;
}

// Tried in order. --in-process-gpu: a sandbox that blocks Chromium's separate GPU process stops rendering, so axe and screenshots hang.
// --single-process: the macOS sandbox around Claude Code's Bash tool refuses the Mach service Chromium registers for its child processes.
const LAUNCH_ARGS = [['--in-process-gpu'], ['--single-process', '--in-process-gpu']];

/**
 * Launches headless Chromium from the first location that has everything.
 * Returns { browser, axeSource, versions, location } or { problems } listing why each location failed.
 */
export async function launchBrowser(toolsDir) {
  const problems = [];
  for (const location of toolLocations(toolsDir)) {
    const missing = ['playwright', 'axe-core'].filter((name) => !existsSync(path.join(packageDir(location, name), 'package.json')));
    if (missing.length) {
      problems.push(`${location.label}: ${missing.join(' and ')} not installed`);
      continue;
    }
    // Playwright reads the browser folder from this variable when it launches.
    process.env.PLAYWRIGHT_BROWSERS_PATH = location.browsersPath;
    let playwright;
    try {
      playwright = await import(pathToFileURL(path.join(packageDir(location, 'playwright'), 'index.mjs')).href);
    } catch (error) {
      problems.push(`${location.label}: Playwright did not load (${error.message.split('\n')[0]})`);
      continue;
    }
    const failures = [];
    for (const args of LAUNCH_ARGS) {
      try {
        const browser = await playwright.chromium.launch({ headless: true, args, timeout: 30000 });
        const axeSource = readFileSync(path.join(packageDir(location, 'axe-core'), 'axe.min.js'), 'utf8');
        const versions = {
          playwright: packageVersion(location, 'playwright'),
          'axe-core': packageVersion(location, 'axe-core'),
          chromium: browser.version(),
          mode: args.includes('--single-process') ? 'single-process' : 'standard',
        };
        return { browser, axeSource, versions, location };
      } catch (error) {
        failures.push(error.message.split('\n')[0]);
      }
    }
    problems.push(`${location.label}: Chromium did not start (${failures.join('; then ')})`);
  }
  return { problems };
}
