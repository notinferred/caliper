#!/usr/bin/env node
// Saves a screenshot of a target, so judged rules can point to an image of what was inspected.
import { parseArgs } from 'node:util';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { launchBrowser, installCommand } from '../lib/tools.mjs';
import { EXIT } from '../lib/vocabulary.mjs';
import { openTarget } from './target.mjs';
import { isMainModule } from '../lib/cli.mjs';

const HELP = `Usage: node scripts/measure/screenshot.mjs --target <url|file|folder> --out <file.png> [options]

  --target <t>       A URL, a local HTML file, or a folder to serve for the run
  --out <file>       Where to save the PNG
  --width <px>       Viewport width in CSS pixels (default 1280)
  --height <px>      Viewport height in CSS pixels (default 800)
  --full-page        Capture the whole page, not only the first screen
  --tools-dir <dir>  Folder holding the measuring tools (see scripts/tools-install.mjs)
  --help             Show this help

Exit codes: 0 saved; 2 could not run (no browser, page unreachable, bad arguments).`;

async function main() {
  let values;
  try {
    ({ values } = parseArgs({
      options: {
        target: { type: 'string' }, out: { type: 'string' }, width: { type: 'string', default: '1280' }, height: { type: 'string', default: '800' },
        'full-page': { type: 'boolean' }, 'tools-dir': { type: 'string' }, help: { type: 'boolean' },
      },
    }));
  } catch (error) {
    console.error(`${error.message}\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }
  if (values.help) {
    console.log(HELP);
    return EXIT.OK;
  }
  const width = Number(values.width);
  const height = Number(values.height);
  if (!values.target || !values.out || !(width > 0) || !(height > 0)) {
    console.error(`--target and --out are required; --width and --height must be positive numbers.\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }

  let opened;
  let launched;
  try {
    opened = await openTarget(values.target);
    launched = await launchBrowser(values['tools-dir']);
    if (!launched.browser) throw new Error(`could not start the browser: ${launched.problems.join('; ')}. Install the tools with: ${installCommand(values['tools-dir'])}`);
    const context = await launched.browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    const response = await page.goto(opened.url, { waitUntil: 'load', timeout: 30000 });
    if (response && response.status() >= 400) throw new Error(`page unreachable: HTTP ${response.status()}`);
    mkdirSync(path.dirname(path.resolve(values.out)), { recursive: true });
    await page.screenshot({ path: values.out, fullPage: Boolean(values['full-page']), timeout: 30000 });
    console.log(`Screenshot saved to ${values.out} (${width}×${height} viewport${values['full-page'] ? ', full page' : ''}).`);
    return EXIT.OK;
  } catch (error) {
    console.error(`Could not take the screenshot: ${error.message.split('\n')[0]}`);
    return EXIT.COULD_NOT_RUN;
  } finally {
    await launched?.browser?.close();
    await opened?.close();
  }
}

if (isMainModule(import.meta.url)) {
  process.exitCode = await main();
}
