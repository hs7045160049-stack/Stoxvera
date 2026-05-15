const http = require('http');

const html = (title, body) => `<!doctype html><html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>${title}</title><style>body{font-family:Inter,Arial,sans-serif;background:#070b14;color:#fff;margin:0;padding:24px}.card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:16px;padding:18px;margin:12px 0}a{color:#7dd3fc;text-decoration:none}.grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}input{display:block;width:100%;margin:8px 0;padding:10px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#fff}button{background:#2563eb;color:#fff;border:0;padding:10px 14px;border-radius:8px;cursor:pointer}</style></head><body>${body}</body></html>`;

const routes = {
  '/': html('StoxVera', `<h1>StoxVera</h1><p>Fallback runtime is active (no npm install required).</p><div class="card"><a href="/login">Login</a> · <a href="/signup">Signup</a> · <a href="/dashboard">Dashboard</a> · <a href="/admin">Admin</a></div>`),
  '/login': html('Login', `<h1>Login</h1><div class="card"><input placeholder="Email"><input placeholder="Password" type="password"><button>Login</button><p>Firebase full auth works in Next.js mode when dependencies are installable.</p></div>`),
  '/signup': html('Signup', `<h1>Signup</h1><div class="card"><input placeholder="Name"><input placeholder="Email"><input placeholder="Password" type="password"><button>Create account</button></div>`),
  '/dashboard': html('Dashboard', `<h1>Client Dashboard</h1><div class="grid"><div class="card">Live Advisory Signals</div><div class="card">Notifications</div><div class="card">Watchlist</div></div>`),
  '/admin': html('Admin', `<h1>Admin Console</h1><div class="grid"><div class="card">User Management</div><div class="card">Personalized Signals</div></div>`),
  '/health': JSON.stringify({ ok: true, mode: 'fallback-server', time: new Date().toISOString() })
};

const server = http.createServer((req, res) => {
  const path = (req.url || '/').split('?')[0];
  const payload = routes[path];
  if (!payload) {
    res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
    res.end(html('404', '<h1>404</h1><a href="/">Go home</a>'));
    return;
  }
  if (path === '/health') {
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
    res.end(payload);
    return;
  }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  res.end(payload);
});

const port = Number(process.env.PORT || 3000);
server.listen(port, () => {
  console.log(`StoxVera fallback server running at http://localhost:${port}`);
});
