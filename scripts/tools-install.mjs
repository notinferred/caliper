#!/usr/bin/env node
// Installs the measuring tools (Playwright, axe-core, headless Chromium) into one folder. Never installs globally.
import { parseArgs } from 'node:util';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { REPO_ROOT, readJson } from './lib/catalog.mjs';
import { EXIT } from './lib/vocabulary.mjs';
import { isMainModule } from './lib/cli.mjs';

const HELP = `Usage: node scripts/tools-install.mjs [--tools-dir <dir>] [--with-deps]

Installs what the measuring checks need, at the versions pinned in caliper's package.json.

  --tools-dir <dir>  Install Playwright and axe-core into <dir>/node_modules and Chromium into <dir>/browsers.
                     A plugin user's setup passes \${CLAUDE_PLUGIN_DATA}/tools here, which survives plugin updates.
                     Without it, only Chromium is installed, into this repository's .tools/browsers,
                     for a repository whose dependencies were installed with npm install.
  --with-deps        Also install the operating system libraries Chromium needs (Linux only; uses sudo). For CI.
  --help             Show this help

Exit codes: 0 installed; 2 could not install (the message says why).`;

function run(command, args, env) {
  console.log(`> ${command} ${args.join(' ')}`);
  const result = spawnSync(command, args, { stdio: 'inherit', env: { ...process.env, ...env } });
  if (result.error) throw new Error(`${command} could not start: ${result.error.message}`);
  if (result.status !== 0) throw new Error(`${command} exited with code ${result.status}`);
}

export function install({ toolsDir, withDeps }) {
  const packageRoot = toolsDir ? path.resolve(toolsDir) : REPO_ROOT;
  if (toolsDir) {
    const { dependencies } = readJson(path.join(REPO_ROOT, 'package.json'));
    mkdirSync(packageRoot, { recursive: true });
    writeFileSync(path.join(packageRoot, 'package.json'), `${JSON.stringify({ name: 'caliper-tools', private: true, dependencies }, null, 2)}\n`);
    const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
    run(npm, ['install', '--prefix', packageRoot, '--no-audit', '--no-fund']);
  }
  const cli = path.join(packageRoot, 'node_modules', 'playwright', 'cli.js');
  if (!existsSync(cli)) throw new Error(`Playwright is not installed in ${packageRoot}; run npm install there first, or pass --tools-dir`);
  const browsersPath = toolsDir ? path.join(packageRoot, 'browsers') : path.join(REPO_ROOT, '.tools', 'browsers');
  // Only the headless shell: the checks never show a window, and it is a fraction of the full browser's size.
  const args = [cli, 'install', '--only-shell', 'chromium'];
  if (withDeps) args.splice(2, 0, '--with-deps');
  run(process.execPath, args, { PLAYWRIGHT_BROWSERS_PATH: browsersPath });
  return { packageRoot, browsersPath };
}

async function main() {
  let values;
  try {
    ({ values } = parseArgs({ options: { 'tools-dir': { type: 'string' }, 'with-deps': { type: 'boolean' }, help: { type: 'boolean' } } }));
  } catch (error) {
    console.error(`${error.message}\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }
  if (values.help) {
    console.log(HELP);
    return EXIT.OK;
  }
  try {
    const { packageRoot, browsersPath } = install({ toolsDir: values['tools-dir'], withDeps: values['with-deps'] });
    console.log(`Measuring tools ready: packages in ${packageRoot}, browser in ${browsersPath}.`);
    return EXIT.OK;
  } catch (error) {
    console.error(`Could not install the measuring tools: ${error.message}`);
    return EXIT.COULD_NOT_RUN;
  }
}

if (isMainModule(import.meta.url)) {
  process.exitCode = await main();
}
