import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const PORT = 3000;
const CONTENT_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.jpg': 'image/jpeg',
    '.png': 'image/png',
    '.pdf': 'application/pdf'
};

createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url, `http://localhost:${PORT}`).pathname);
    const target = join(ROOT, path);
    const isDirectory = existsSync(target) && statSync(target).isDirectory();

    if (isDirectory && !path.endsWith('/')) {
        response.writeHead(301, { Location: `${path}/` }).end();
        return;
    }

    const file = isDirectory ? join(target, 'index.html') : target;
    if (!existsSync(file)) {
        response.writeHead(404, { 'Content-Type': CONTENT_TYPES['.html'] }).end('Nie znaleziono strony');
        return;
    }

    response.writeHead(200, { 'Content-Type': CONTENT_TYPES[extname(file).toLowerCase()] || 'application/octet-stream' });
    createReadStream(file).pipe(response);
}).listen(PORT, '127.0.0.1', () => console.log(`Podgląd strony: http://localhost:${PORT}`));
