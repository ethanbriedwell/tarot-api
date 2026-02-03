const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;

// Load the deck once at startup (In-memory caching)
const deck = JSON.parse(fs.readFileSync(path.join(__dirname, 'tarotdeck'), 'utf8'));

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (url.pathname === '/draw' && req.method === 'GET') {
    const count = Math.min(Math.max(parseInt(url.searchParams.get('count')) || 1, 1), 10);

    // BOLT OPTIMIZATION: Use a Set for O(k) unique selection.
    // This is more efficient than cloning and splicing the deck array.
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
    console.log(`⚡ Bolt: Tarot API active at http://localhost:${port}`);
  });
}

module.exports = server;
