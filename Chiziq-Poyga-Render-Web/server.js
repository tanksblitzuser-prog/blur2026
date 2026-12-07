// Chiziq Poyga: oddiy statik server (qo'shimcha paket kerak emas)
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const PORT = process.env.PORT || 3000;
const FILE = path.join(__dirname, 'public', 'index.html');
const html = fs.readFileSync(FILE);
const gz = zlib.gzipSync(html, { level: 9 });
http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];
  if (url === '/healthz') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('ok'); }
  if (url !== '/' && url !== '/index.html') { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Topilmadi'); }
  const headers = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff', Vary: 'Accept-Encoding' };
  if (/\bgzip\b/.test(req.headers['accept-encoding'] || '')) { headers['Content-Encoding'] = 'gzip'; res.writeHead(200, headers); return res.end(gz); }
  res.writeHead(200, headers); res.end(html);
}).listen(PORT, '0.0.0.0', () => console.log('Chiziq Poyga ishlayapti: port ' + PORT));
