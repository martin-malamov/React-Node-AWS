import http from 'http';
import url from 'url';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';

const users = {};
const SECRET_KEY = 'secret_project_key';

const parseBody = (req) => {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(err);
      }
    });
  });
};

const server = http.createServer(async (req, res) => {
  // Add CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204, { 'Content-Type': 'text/plain' });
    return res.end();
  }

    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

  if (req.method === 'POST' && pathname === '/register') {
    try {
      const { email, password, username } = await parseBody(req);
      if (users[email]) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ message: 'User already exists' }));
      }

      const hashedPassword = crypto.createHash('sha256').update(password).digest('hex');
      users[email] = { email, password: hashedPassword, username };

      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'User registered successfully' }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Internal server error' }));
    }
  } else if (req.method === 'POST' && pathname === '/login') {
    try {
      const { email, password } = await parseBody(req);
      const hashedPassword = crypto.createHash('sha256').update(password).digest('hex');

      if (!users[email] || users[email].password !== hashedPassword) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ message: 'Invalid credentials' }));
      }

      const token = jwt.sign({ email }, SECRET_KEY, { expiresIn: '1h' });

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Login successful', token, username: users[email].username }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Internal server error' }));
    }
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Not found' }));
  }
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});