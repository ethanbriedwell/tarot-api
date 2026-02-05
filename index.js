const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;

// Load the deck once at startup (In-memory caching)
let deck = [];
let precomputedCards = [];

try {
  const deckPath = path.join(__dirname, 'tarotdeck');
  const data = fs.readFileSync(deckPath, 'utf8');
  deck = JSON.parse(data);

  // BOLT OPTIMIZATION: Pre-compute JSON strings for each card and orientation variant.
  // This avoids repeated object creation and JSON.stringify() calls on every request.
  precomputedCards = deck.map(card => ({
    upright: JSON.stringify({
      name: card.name,
      orientation: 'upright',
      meaning: card.meaning_up
    }),
    reversed: JSON.stringify({
      name: card.name,
      orientation: 'reversed',
      meaning: card.meaning_rev
    })
  }));
} catch (err) {
  console.error('⚡ Bolt: Failed to load tarotdeck. Ensure the file exists and is valid JSON.');
  process.exit(1);
}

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

    // BOLT OPTIMIZATION: Use pre-computed JSON strings and join them to avoid
    // full object serialization on every request.
    const selectedJSONs = [];
    for (const idx of chosenIndices) {
      const isReversed = Math.random() > 0.5;
      selectedJSONs.push(isReversed ? precomputedCards[idx].reversed : precomputedCards[idx].upright);
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(`{"count":${selectedJSONs.length},"cards":[${selectedJSONs.join(',')}]}`);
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
