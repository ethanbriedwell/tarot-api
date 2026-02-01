const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const port = process.env.PORT || 3000;

// Load and cache the tarot deck exactly once at startup for maximum performance
let deck = [];
try {
  const deckPath = path.join(__dirname, 'tarotdeck');
  const data = fs.readFileSync(deckPath, 'utf8');
  deck = JSON.parse(data);
  console.log(`⚡ Bolt: Loaded ${deck.length} cards into memory cache.`);
} catch (err) {
  console.error('Failed to load tarotdeck. Ensure the file exists and is valid JSON.');
  process.exit(1);
}

/**
 * BOLT OPTIMIZATION:
 * 1. Zero dependencies: Using vanilla Node.js 'http' module eliminates the overhead
 *    of frameworks like Express, reducing startup time and memory footprint.
 * 2. In-memory caching: The deck is parsed once at startup, avoiding expensive
 *    disk I/O and JSON parsing on every request.
 */
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  // Route: GET /draw?count=N
  if (parsedUrl.pathname === '/draw' && req.method === 'GET') {
    let count = parseInt(parsedUrl.query.count) || 1;
    if (isNaN(count) || count < 1) count = 1;
    if (count > 10) count = 10;

    const cards = [];
    const deckCopy = [...deck];

    // Select random cards from the cached deck
    for (let i = 0; i < count; i++) {
      const randomIndex = Math.floor(Math.random() * deckCopy.length);
      const card = deckCopy.splice(randomIndex, 1)[0];
      const isReversed = Math.random() > 0.5;

      cards.push({
        name: card.name,
        orientation: isReversed ? 'reversed' : 'upright',
        meaning: isReversed ? card.meaning_rev : card.meaning_up
      });
    }

    res.writeHead(200, {
      'Content-Type': 'application/json',
      'X-Performance': 'Bolt-Optimized'
    });
    res.end(JSON.stringify({ count: cards.length, cards }));
  }
  // Route: GET /health
  else if (parsedUrl.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
  }
  // Fallback
  else {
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
