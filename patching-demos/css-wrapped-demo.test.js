// Run with: node --test patching-demos/css-wrapped-demo.test.js
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const net = require('node:net');
const server = require('./css-wrapped-demo.js');

before(() => new Promise((resolve) => server.listen(0, '127.0.0.1', resolve)));
after(() => new Promise((resolve) => {
  server.close(resolve);
  server.closeAllConnections();
}));

// Use a raw socket: http.request() and fetch() refuse to send malformed requests.
// Resolves with the status code once `until` appears in the response.
function request(target, { host = 'localhost', until = '\r\n\r\n' } = {}) {
  return new Promise((resolve, reject) => {
    let data = '';
    const socket = net.connect(server.address().port, '127.0.0.1', () => {
      socket.write(`GET ${target} HTTP/1.1\r\nHost: ${host}\r\nConnection: close\r\n\r\n`);
    });
    socket.setEncoding('utf8');
    socket.on('data', (chunk) => {
      data += chunk;
      if (data.includes(until)) {
        resolve(Number(data.split(' ')[1]));
        socket.destroy();
      }
    });
    // Fail rather than hang if the handler throws and never responds.
    socket.setTimeout(2000, () => socket.destroy(new Error('Timed out waiting for response')));
    socket.on('error', reject);
    socket.on('close', () => reject(new Error(`Closed before ${JSON.stringify(until)}: ${data}`)));
  });
}

for (const host of ['localhost:99999', 'example.com:notaport', '[invalid', 'bad host']) {
  test(`ignores malformed Host header: ${host}`, async () => {
    assert.equal(await request('/style.css', { host }), 200);
  });
}

for (const target of ['http://[invalid/', '//[invalid']) {
  test(`returns 400 for malformed request target: ${target}`, async () => {
    assert.equal(await request(target), 400);
    assert.equal(await request('/style.css'), 200, 'server should still respond');
  });
}

const DEFAULT_DELAYS = [3000, 5000, 7000, 9000];
const CAPPED_DELAYS = [60000, 120000, 180000, 240000];

for (const [delay, expected] of [
  ['99', DEFAULT_DELAYS],
  ['-1', DEFAULT_DELAYS],
  ['abc', DEFAULT_DELAYS],
  ['Infinity', DEFAULT_DELAYS],
  ['100', [100, 200, 300, 400]],
  ['60000', CAPPED_DELAYS],
  ['60001', CAPPED_DELAYS],
  ['536870911', CAPPED_DELAYS],
  ['2147483647', CAPPED_DELAYS],
]) {
  test(`schedules patches within bounds for delay=${delay}`, async (t) => {
    // Record the scheduled delays without waiting for them.
    const setTimeoutMock = t.mock.method(globalThis, 'setTimeout', () => undefined);
    // The patches are scheduled in the same tick as the shell is written.
    assert.equal(await request(`/?delay=${delay}`, { until: '</main>' }), 200);
    assert.deepEqual(setTimeoutMock.mock.calls.map((call) => call.arguments[1]), expected);
  });
}
