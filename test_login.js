const http = require('http');
const password = process.env.TEST_ADMIN_PASSWORD;
if (!password) {
  console.error('Set TEST_ADMIN_PASSWORD before running the login test.');
  process.exit(1);
}
const data = JSON.stringify({ username: 'admin', password });
const req = http.request({ hostname: 'localhost', port: 3000, path: '/api/admin/login', method: 'POST',
  headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) }
}, res => {
  let body = '';
  res.on('data', c => body += c);
  res.on('end', () => { console.log('Status:', res.statusCode); console.log('Response:', body); });
});
req.write(data);
req.end();
