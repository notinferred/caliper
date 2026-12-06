// Shared by every command-line script.
import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// True when the module was started as a script. Real paths are compared, since a symlinked path (such as macOS /var) would never match the module URL.
export function isMainModule(moduleUrl) {
  if (!process.argv[1]) return false;
  try {
    return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(moduleUrl));
  } catch {
    return false;
  }
}
