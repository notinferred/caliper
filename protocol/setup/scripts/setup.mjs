#!/usr/bin/env node
// Creates a project's design folder from the templates, adding only missing files and never overwriting one.
import { parseArgs } from 'node:util';
import { copyFileSync, existsSync, mkdirSync, readdirSync, realpathSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const POINTER_FILE = 'caliper.json';
const DEFAULT_DESIGN_DIR = 'design';
const EXIT = { OK: 0, COULD_NOT_RUN: 2 };

const HELP = `Usage: node protocol/setup/scripts/setup.mjs --project <dir> [--design-dir <folder>]

Copies caliper's templates into the project's design folder. Existing files are left as they are.

  --project <dir>        The project root
  --design-dir <folder>  The design folder, relative to the project root (default design). Any other folder is
                         recorded in ${POINTER_FILE} at the project root so every skill finds it
  --help                 Show this help

Exit codes: 0 done (the output lists what was created and what was kept); 2 could not run.`;

const TEMPLATES = fileURLToPath(new URL('../../templates/', import.meta.url));

function* templateFiles(folder, relative = '') {
  for (const entry of readdirSync(path.join(folder, relative), { withFileTypes: true })) {
    const next = path.join(relative, entry.name);
    if (entry.isDirectory()) yield* templateFiles(folder, next);
    else yield next;
  }
}

export function setupDesign({ projectRoot, designDir = DEFAULT_DESIGN_DIR }) {
  const root = path.resolve(projectRoot);
  const target = path.resolve(root, designDir);
  if (path.isAbsolute(designDir) || !target.startsWith(root + path.sep)) throw new Error('--design-dir must be a folder inside the project');
  const pointerPath = path.join(root, POINTER_FILE);
  const created = [];
  const kept = [];
  for (const file of templateFiles(TEMPLATES)) {
    const destination = path.join(target, file);
    const shown = path.relative(root, destination).split(path.sep).join('/');
    if (existsSync(destination)) {
      kept.push(shown);
      continue;
    }
    mkdirSync(path.dirname(destination), { recursive: true });
    copyFileSync(path.join(TEMPLATES, file), destination);
    created.push(shown);
  }
  if (path.relative(root, target) !== DEFAULT_DESIGN_DIR) {
    if (existsSync(pointerPath)) kept.push(POINTER_FILE);
    else {
      writeFileSync(pointerPath, `${JSON.stringify({ designDir: path.relative(root, target).split(path.sep).join('/') }, null, 2)}\n`);
      created.push(POINTER_FILE);
    }
  }
  return { created, kept };
}

async function main() {
  let values;
  try {
    ({ values } = parseArgs({ options: { project: { type: 'string' }, 'design-dir': { type: 'string' }, help: { type: 'boolean' } } }));
  } catch (error) {
    console.error(`${error.message}\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }
  if (values.help) {
    console.log(HELP);
    return EXIT.OK;
  }
  if (!values.project) {
    console.error(`--project is required.\n\n${HELP}`);
    return EXIT.COULD_NOT_RUN;
  }
  try {
    const { created, kept } = setupDesign({ projectRoot: values.project, designDir: values['design-dir'] });
    for (const file of created) console.log(`created ${file}`);
    for (const file of kept) console.log(`kept    ${file} (already there)`);
    return EXIT.OK;
  } catch (error) {
    console.error(`Could not set up the design folder: ${error.message}`);
    return EXIT.COULD_NOT_RUN;
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  process.exitCode = await main();
}
