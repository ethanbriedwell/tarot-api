const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;

// Load the deck once at startup (In-memory caching)
let deck = [];
try {
  const deckPath = path.join(__dirname, 'tarotdeck');
  deck = JSON.parse(fs.readFileSync(deckPath, 'utf8'));
} catch (err) {
  console.error('Failed to load tarotdeck:', err);
  process.exit(1);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${port}`);

  if (url.pathname === '/draw' && req.method === 'GET') {
    const countParam = url.searchParams.get('count');
    const count = Math.min(Math.max(parseInt(countParam) || 1, 1), 10);

    // BOLT OPTIMIZATION: Use a Set to ensure unique card selection in O(count) time.
    const chosenIndices = new Set();
    while (chosenIndices.size < count) {
      chosenIndices.add(Math.floor(Math.random() * deck.length));
    }

    const cards = Array.from(chosenIndices).map(idx => {
      const card = deck[idx];
      const isReversed = Math.random() > 0.5;
      return {
        name: card.name,
        orientation: isReversed ? 'reversed' : 'upright',
        meaning: isReversed ? card.meaning_rev : card.meaning_up
      };
    });

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ count: cards.length, cards }));
  } else if (url.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

if (require.main === module) {
  server.listen(port, () => {
    console.log(`Tarot API active at http://localhost:${port}`);
  });
}

module.exports = server;
