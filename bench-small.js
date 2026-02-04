const { EventEmitter } = require('events');

class MockRes extends EventEmitter {
  constructor() {
    super();
    this.headers = {};
    this.statusCode = 200;
    this.body = '';
  }
  writeHead(code, headers) {
    this.statusCode = code;
    this.headers = { ...this.headers, ...headers };
  }
  end(data) {
    this.body = data;
    this.emit('finish');
  }
}

const deck = Array(78).fill(0).map((_, i) => ({
  name: `Card ${i}`,
  meaning_up: 'Upright',
  meaning_rev: 'Reversed'
}));

function originalHandler(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const pathname = url.pathname;
  const count = 3;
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
  res.end(JSON.stringify({ count: cards.length, cards }));
}

function optimizedHandler(req, res) {
  const reqUrl = req.url;
  const qIdx = reqUrl.indexOf('?');
  const pathname = qIdx === -1 ? reqUrl : reqUrl.slice(0, qIdx);
  const count = 3;
  const chosenIndices = new Set();
  while (chosenIndices.size < count) {
    chosenIndices.add(Math.floor(Math.random() * deck.length));
  }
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
  res.end(JSON.stringify({ count: cards.length, cards }));
}

const req = { url: '/draw?count=3' };
const ITERATIONS = 100000;

console.time('Original');
for (let i = 0; i < ITERATIONS; i++) {
  originalHandler(req, new MockRes());
}
console.timeEnd('Original');

console.time('Optimized');
for (let i = 0; i < ITERATIONS; i++) {
  optimizedHandler(req, new MockRes());
}
console.timeEnd('Optimized');
