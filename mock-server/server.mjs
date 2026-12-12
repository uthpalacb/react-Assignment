// Tiny stand-in for the Spring Boot backend used in the tutorials.
// Serves GET/POST/PUT/DELETE on http://localhost:8081/api/employees (in memory).
import http from 'node:http';

let nextId = 4;
let employees = [
  { id: 1, firstName: 'Sandip', lastName: 'Perera', email: 'sandip@example.com' },
  { id: 2, firstName: 'Navod', lastName: 'Gunasinghe', email: 'navod@example.com' },
  { id: 3, firstName: 'Amara', lastName: 'Senarath', email: 'amara@example.com' },
];

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};
const send = (res, code, body) => {
  res.writeHead(code, { 'Content-Type': 'application/json', ...cors });
  res.end(body === undefined ? '' : JSON.stringify(body));
};

http.createServer((req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204);
  const m = (req.url || '').match(/^\/api\/employees(?:\/(\d+))?\/?$/);
  if (!m) return send(res, 404, { error: 'Not found' });
  const id = m[1] ? Number(m[1]) : null;
  let raw = '';
  req.on('data', (c) => (raw += c));
  req.on('end', () => {
    const body = raw ? JSON.parse(raw) : {};
    if (req.method === 'GET' && id === null) return send(res, 200, employees);
    if (req.method === 'GET') {
      const e = employees.find((x) => x.id === id);
      return e ? send(res, 200, e) : send(res, 404, { error: 'Not found' });
    }
    if (req.method === 'POST' && id === null) {
      const e = { id: nextId++, firstName: body.firstName, lastName: body.lastName, email: body.email };
      employees.push(e);
      return send(res, 201, e);
    }
    if (req.method === 'PUT' && id !== null) {
      const i = employees.findIndex((x) => x.id === id);
      if (i < 0) return send(res, 404, { error: 'Not found' });
      employees[i] = { id, firstName: body.firstName, lastName: body.lastName, email: body.email };
      return send(res, 200, employees[i]);
    }
    if (req.method === 'DELETE' && id !== null) {
      employees = employees.filter((x) => x.id !== id);
      return send(res, 200, {});
    }
    send(res, 405, { error: 'Method not allowed' });
  });
}).listen(8081, () => console.log('Mock employee API running on http://localhost:8081/api/employees'));
