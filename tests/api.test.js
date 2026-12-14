const { test } = require('node:test');
const assert = require('node:assert');
const BASE = 'https://jsonplaceholder.typicode.com';
test('GET /posts/1 returns schema', async () => {
  const r = await fetch(`${BASE}/posts/1`); assert.equal(r.status, 200);
  const b = await r.json();
  assert.equal(typeof b.id, 'number'); assert.equal(typeof b.title, 'string');
});
test('GET unknown returns 404', async () => {
  const r = await fetch(`${BASE}/posts/99999`); assert.equal(r.status, 404);
});
test('POST /posts creates resource', async () => {
  const r = await fetch(`${BASE}/posts`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({title:'qa',body:'demo',userId:1}) });
  assert.equal(r.status, 201);
});
