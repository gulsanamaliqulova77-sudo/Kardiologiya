const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 5000;
const logFayl = path.join(__dirname, 'access.log');

function logYoz(req) {
  const vaqt = new Date().toLocaleString();
  const ip = req.socket.remoteAddress;
  const url = req.url;
  const qator = vaqt + ' | ' + ip + ' | ' + url + '\n';

  fs.appendFile(logFayl, qator, function (xato) {
    if (xato) {
      console.log('Log yozishda xato:', xato.message);
    }
  });
}

const server = http.createServer(function (req, res) {
  logYoz(req);

  if (req.url === '/') {
    const htmlYol = path.join(__dirname, 'public', 'index.html');
    fs.readFile(htmlYol, function (xato, data) {
      if (xato) {
        res.writeHead(500);
        res.end('Server xatosi');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(data);
    });
  } else if (req.url === '/api/xizmatlar') {
    const xizmatlar = [
      { id: 1, nomi: 'EKG', narx: 80000 },
      { id: 2, nomi: 'Exo-KG', narx: 150000 },
      { id: 3, nomi: 'Kardiolog maslahati', narx: 100000 }
    ];
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(xizmatlar));
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ xato: 'Bunday manzil topilmadi' }));
  }
});

server.listen(PORT, function () {
  console.log('Server ishlamoqda: http://localhost:' + PORT);
});