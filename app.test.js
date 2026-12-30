const test = require('node:test');
const assert = require('node:assert');
const server = require('./app');

test('home page responds', async () => {
  await new Promise((done) => server.listen(0, done));
  const res = await fetch(`http://localhost:${server.address().port}`);
  assert.strictEqual(res.status, 200);
  server.close();
});
