// Turns a target (URL, HTML file or folder) into a URL the browser can open.
import { createServer } from 'node:http';
import { existsSync, statSync, createReadStream } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8', '.htm': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.ttf': 'font/ttf', '.otf': 'font/otf', '.txt': 'text/plain; charset=utf-8', '.vtt': 'text/vtt; charset=utf-8',
};

function serveFolder(root) {
  return new Promise((resolve, reject) => {
    const server = createServer((request, response) => {
      const urlPath = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
      let file = path.join(root, urlPath);
      if (!file.startsWith(root)) {
        response.writeHead(403).end();
        return;
      }
      if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
      if (!existsSync(file)) {
        response.writeHead(404).end();
        return;
      }
      response.writeHead(200, { 'content-type': CONTENT_TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream' });
      createReadStream(file).pipe(response);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

export function isUrl(target) {
  return /^(https?|file):\/\//i.test(target);
}

/**
 * Returns { url, close }. A folder is served on 127.0.0.1 for the length of the run; close() stops it.
 * Throws when a path target does not exist.
 */
export async function openTarget(target) {
  if (isUrl(target)) return { url: target, close: async () => {} };
  const absolute = path.resolve(target);
  if (!existsSync(absolute)) throw new Error(`target not found: ${target}`);
  if (statSync(absolute).isFile()) return { url: pathToFileURL(absolute).href, close: async () => {} };
  const server = await serveFolder(absolute);
  const { port } = server.address();
  return {
    url: `http://127.0.0.1:${port}/`,
    close: () => new Promise((resolve) => {
      server.closeAllConnections();
      server.close(() => resolve());
    }),
  };
}

// The target as recorded in findings and audits: URLs as given, paths made absolute so two runs compare equal.
export function normaliseTarget(target) {
  return isUrl(target) ? target : path.resolve(target);
}
