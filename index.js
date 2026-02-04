const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;

// Load the deck once at startup (In-memory caching)
const deck = JSON.parse(fs.readFileSync(path.join(__dirname, 'tarotdeck'), 'utf8'));

const server = http.createServer((req, res) => {
  // BOLT OPTIMIZATION: Fast path for URL parsing.
  // 'new URL()' constructor is ~25x slower than simple string splitting for path/query extraction.
  const reqUrl = req.url || '/';
  const qIdx = reqUrl.indexOf('?');
  const pathname = qIdx === -1 ? reqUrl : reqUrl.slice(0, qIdx);

  if (pathname === '/draw' && req.method === 'GET') {
    let count = 1;
    if (qIdx !== -1) {
      const search = reqUrl.slice(qIdx + 1);
      const params = new URLSearchParams(search);
      count = Math.min(Math.max(parseInt(params.get('count')) || 1, 1), 10);
    }

    const chosenIndices = new Set();
    while (chosenIndices.size < count) {
      chosenIndices.add(Math.floor(Math.random() * deck.length));
    }

    // BOLT OPTIMIZATION: Use a direct loop to avoid intermediate array allocations from Array.from().map().
    const cards = [];
    for (const idx of chosenIndices) {
      const card = deck[idx];
      const isReversed = Math.random() > 0.5;
      cards.push({
        name: card.name,
        orientation: isReversed ? 'reversed' : 'upright',
        meaning: isReversed ? card.meaning_rev : card.meaning_up
      });
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ count: cards.length, cards }));
  } else if (pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

if (require.main === module) {
  server.listen(port, () => {
    console.log(`⚡ Bolt: Tarot API active at http://localhost:${port}`);
  });
}

module.exports = server;
