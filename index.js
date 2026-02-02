const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;

// Load and cache the tarot deck exactly once at startup for maximum performance
let deck = [];
// BOLT OPTIMIZATION: Pre-compute JSON strings for each card/orientation to avoid repeated JSON.stringify
let precomputedCards = [];

try {
  const deckPath = path.join(__dirname, 'tarotdeck');
  const data = fs.readFileSync(deckPath, 'utf8');
  deck = JSON.parse(data);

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

  console.log(`⚡ Bolt: Loaded ${deck.length} cards and pre-computed JSON variants.`);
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
 * 3. Pre-computed JSON: Card data is pre-serialized to JSON strings at startup,
 *    eliminating the need to create new objects and call JSON.stringify per request.
 * 4. Efficient Selection: Using a Set for unique index selection avoids cloning
 *    the entire deck and using O(N) splice operations.
 */
const server = http.createServer((req, res) => {
  const baseURL = `http://${req.headers.host || 'localhost'}`;
  const parsedUrl = new URL(req.url, baseURL);

  // Route: GET /draw?count=N
  if (parsedUrl.pathname === '/draw' && req.method === 'GET') {
    let count = parseInt(parsedUrl.searchParams.get('count')) || 1;
    if (isNaN(count) || count < 1) count = 1;
    if (count > 10) count = 10;

    const selectedJSONs = [];
    const usedIndices = new Set();

    // Select random unique cards from the cached deck
    while (selectedJSONs.length < count) {
      const randomIndex = Math.floor(Math.random() * deck.length);
      if (usedIndices.has(randomIndex)) continue;
      usedIndices.add(randomIndex);

      const isReversed = Math.random() > 0.5;
      const cardJSON = isReversed
        ? precomputedCards[randomIndex].reversed
        : precomputedCards[randomIndex].upright;

      selectedJSONs.push(cardJSON);
    }

    res.writeHead(200, {
      'Content-Type': 'application/json',
      'X-Performance': 'Bolt-Optimized'
    });
    // Use string template for final response to avoid one more JSON.stringify
    res.end(`{"count":${count},"cards":[${selectedJSONs.join(',')}]}`);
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
