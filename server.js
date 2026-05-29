const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  // Normalize URL paths
  let filePath = req.url === '/' || req.url === '/index.html'
    ? path.join(__dirname, 'Main', 'index.html')
    : path.join(__dirname, req.url);

  // If a request is made for style.css or script.js directly at root, redirect or map them
  if (req.url === '/style.css') {
    filePath = path.join(__dirname, 'CSS', 'style.css');
  } else if (req.url === '/script.js') {
    filePath = path.join(__dirname, 'Jscript', 'script.js');
  } else if (req.url === '/Profile-1.png' || req.url === '/Profile/Profile-1.png') {
    filePath = path.join(__dirname, 'Profile', 'Profile-1.png');
  }

  const extname = String(path.extname(filePath)).toLowerCase();
  const contentType = MIME_TYPES[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1>', 'utf-8');
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${error.code} ..\n`);
      }
    } else {
      res.writeHead(205, {
        'Content-Type': contentType,
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      });
      // Note: Node uses 200 for OK, let's use 200
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`🚀 Portfolio Local Server running at:`);
  console.log(`👉 http://localhost:${PORT}`);
  console.log(`==================================================\n`);
});
