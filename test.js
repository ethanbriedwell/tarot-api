const http = require('http');
const server = require('./index.js');

async function runTest() {
  const port = 3001; // Use a different port for testing
  server.listen(port);

  console.log('Testing API...');

  try {
    const res = await new Promise((resolve, reject) => {
      http.get(`http://localhost:${port}/draw?count=3`, (res) => {
        let data = '';
        res.on('data', (chunk) => data += chunk);
        res.on('end', () => resolve({ statusCode: res.statusCode, body: JSON.parse(data) }));
      }).on('error', reject);
    });

    console.log('Status Code:', res.statusCode);
    console.log('Count:', res.body.count);

    if (res.statusCode === 200 && res.body.count === 3 && res.body.cards.length === 3) {
      console.log('✅ Success: Correct number of cards returned.');
    } else {
      console.error('❌ Failure: Unexpected response.', res.body);
      process.exit(1);
    }
  } catch (err) {
    console.error('❌ Test failed:', err);
    process.exit(1);
  } finally {
    server.close();
  }
}

runTest();
