const http = require('http');
const server = require('./index');

const PORT = 3001;
const BASE_URL = `http://localhost:${PORT}`;

async function runTests() {
  const srv = server.listen(PORT);
  console.log('🧪 Starting tests...');

  try {
    // Test /health
    await testEndpoint('/health', (res, body) => {
      if (res.statusCode !== 200) throw new Error('Health check failed status');
      if (body.status !== 'ok') throw new Error('Health check failed body');
    });
    console.log('✅ /health passed');

    // Test /draw default
    await testEndpoint('/draw', (res, body) => {
      if (res.statusCode !== 200) throw new Error('Draw failed status');
      if (body.count !== 1) throw new Error('Draw default count failed');
      if (body.cards.length !== 1) throw new Error('Draw default cards length failed');
    });
    console.log('✅ /draw default passed');

    // Test /draw?count=5
    await testEndpoint('/draw?count=5', (res, body) => {
      if (body.count !== 5) throw new Error('Draw count=5 failed');
      const names = body.cards.map(c => c.name);
      // Note: In theory names could be unique but orientations different,
      // but /draw should return unique cards by index from the deck.
      const uniqueNames = new Set(names);
      if (uniqueNames.size !== 5) throw new Error('Draw unique cards failed');
    });
    console.log('✅ /draw?count=5 (uniqueness) passed');

    // Test /draw?count=15 (capped at 10)
    await testEndpoint('/draw?count=15', (res, body) => {
      if (body.count !== 10) throw new Error('Draw count cap failed');
    });
    console.log('✅ /draw count cap passed');

    // Test 404
    await testEndpoint('/unknown', (res) => {
      if (res.statusCode !== 404) throw new Error('404 failed');
    });
    console.log('✅ 404 passed');

    // Basic Benchmark
    console.log('📊 Running basic benchmark (1000 requests to /draw?count=3)...');
    const start = Date.now();
    for (let i = 0; i < 1000; i++) {
      await testEndpoint('/draw?count=3', () => {});
    }
    const end = Date.now();
    console.log(`⏱️ 1000 requests took ${end - start}ms (${((end - start) / 1000).toFixed(2)}ms per request)`);

    console.log('🎉 All tests passed!');
  } catch (err) {
    console.error('❌ Tests failed:', err.message);
    process.exit(1);
  } finally {
    srv.close();
  }
}

function testEndpoint(path, validator) {
  return new Promise((resolve, reject) => {
    http.get(`${BASE_URL}${path}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const body = data ? JSON.parse(data) : {};
          validator(res, body);
          resolve();
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

runTests();
