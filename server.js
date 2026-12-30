const http = require('http');
const fs = require('fs');
const path = require('path');

// Port 3000 is reserved for evo api. Default to 3001 or Dokploy's PORT env variable.
const PORT = parseInt(process.env.PORT || process.env.CONTAINER_PORT || '3001', 10);
const HOST = '0.0.0.0';
const OUT_DIR = path.resolve(__dirname, 'frontend/out');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
};

const server = http.createServer((req, res) => {
  // CORS & Security headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  // Strip query string and decode URL
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let safePath = path.normalize(urlPath).replace(/^(\.\.[\/\\])+/, '');
  if (safePath === '/' || safePath === '\\') safePath = '/index.html';

  let filePath = path.join(OUT_DIR, safePath);

  // 1. Direct file match
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    return sendFile(res, filePath);
  }

  // 2. Next.js route with .html extension (e.g. /contact -> /contact.html)
  const htmlPath = filePath + '.html';
  if (fs.existsSync(htmlPath) && fs.statSync(htmlPath).isFile()) {
    return sendFile(res, htmlPath);
  }

  // 3. Directory with index.html
  const dirIndexPath = path.join(filePath, 'index.html');
  if (fs.existsSync(dirIndexPath) && fs.statSync(dirIndexPath).isFile()) {
    return sendFile(res, dirIndexPath);
  }

  // 4. Fallback 404
  const notFoundPath = path.join(OUT_DIR, '404.html');
  if (fs.existsSync(notFoundPath)) {
    res.statusCode = 404;
    return sendFile(res, notFoundPath);
  }

  // 5. Fallback index
  const indexPath = path.join(OUT_DIR, 'index.html');
  if (fs.existsSync(indexPath)) {
    return sendFile(res, indexPath);
  }

  res.statusCode = 404;
  res.end('Not Found');
});

function sendFile(res, file) {
  const ext = path.extname(file).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.setHeader('Content-Type', contentType);
  fs.createReadStream(file).pipe(res);
}

server.listen(PORT, HOST, () => {
  console.log(`> Seranex production frontend running on http://${HOST}:${PORT}`);
});
