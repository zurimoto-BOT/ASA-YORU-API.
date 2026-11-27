const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');

  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/') {
    return res.end(JSON.stringify({
      nombre: 'ASA-YORU API',
      estado: 'En línea',
      version: '1.0.0',
      mensaje: 'Bienvenido a ASA-YORU API'
    }));
  }

  if (url.pathname === '/health') {
    return res.end(JSON.stringify({
      ok: true,
      estado: 'funcionando'
    }));
  }

  res.statusCode = 404;
  res.end(JSON.stringify({
    error: 'Endpoint no encontrado'
  }));
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`ASA-YORU API activa en el puerto ${PORT}`);
});
