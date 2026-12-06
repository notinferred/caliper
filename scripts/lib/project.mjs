// Finds a project's shared design folder and records which Intent files a run read.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { INTENT_FILES } from './vocabulary.mjs';

export const POINTER_FILE = 'caliper.json';
export const DEFAULT_DESIGN_DIR = 'design';
// Templates carry this line until a skill fills the file in, so an untouched template does not count as intent.
export const UNFILLED_MARKER = '<!-- caliper:unfilled -->';

/**
 * The design folder is `design/` unless the project root has a caliper.json naming another folder.
 * Returns { relative, absolute, pointer } where pointer is the pointer file path when one was used.
 */
export function resolveDesignDir(projectRoot) {
  const pointerPath = path.join(projectRoot, POINTER_FILE);
  if (!existsSync(pointerPath)) {
    return { relative: DEFAULT_DESIGN_DIR, absolute: path.join(projectRoot, DEFAULT_DESIGN_DIR), pointer: null };
  }
  const { designDir } = JSON.parse(readFileSync(pointerPath, 'utf8'));
  const absolute = path.resolve(projectRoot, designDir ?? '');
  if (typeof designDir !== 'string' || !designDir || path.isAbsolute(designDir) || !absolute.startsWith(path.resolve(projectRoot) + path.sep)) {
    throw new Error(`${POINTER_FILE}: "designDir" must be a relative folder inside the project`);
  }
  return { relative: designDir, absolute, pointer: pointerPath };
}

// The same hash `git hash-object <file>` prints, computed without needing git.
export function gitBlobHash(content) {
  return createHash('sha1').update(`blob ${content.length}\0`).update(content).digest('hex');
}

/**
 * Reads the three Intent files. status is "on file", "partial (missing: …)" or "no intent on file".
 * Each file entry records the version read: its git blob hash and the date it last changed.
 */
export function readIntent(designDirAbsolute, projectRoot) {
  const files = INTENT_FILES.map((name) => {
    const absolute = path.join(designDirAbsolute, name);
    const relative = path.relative(projectRoot, absolute).split(path.sep).join('/');
    if (!existsSync(absolute)) return { name, path: relative, state: 'missing' };
    const content = readFileSync(absolute);
    const state = content.toString('utf8').includes(UNFILLED_MARKER) ? 'unfilled' : 'read';
    return {
      name,
      path: relative,
      state,
      version: `git-blob:${gitBlobHash(content)}`,
      modified: statSync(absolute).mtime.toISOString().slice(0, 10),
    };
  });
  const absent = files.filter((file) => file.state !== 'read').map((file) => file.name);
  let status = 'on file';
  if (absent.length === files.length) status = 'no intent on file';
  else if (absent.length) status = `partial (missing or unfilled: ${absent.join(', ')})`;
  return { status, files };
}
