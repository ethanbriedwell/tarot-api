# 🔮 Tarot Card Draw API

This is a simple Node.js + Express API that returns randomly drawn tarot cards with upright or reversed meanings. It supports 1–10 card draws and can be connected to tools like ChatGPT for use in custom actions, tarot bots, or spiritual tools.

---

## ✨ Features

- Draw 1–10 random tarot cards
- Supports reversed card meanings
- Uses a full 78-card tarot deck (Major + Minor Arcana)
- Lightweight, fast, and easy to deploy
- Compatible with OpenAPI / GPT custom actions

---

## 📦 Installation

```bash
git clone https://github.com/YOUR_USERNAME/tarot-api.git
cd tarot-api
npm install
```

---

## ⚡ Performance

This repository includes a minified version of the tarot deck data (`tarotdeck.min.json`) and a script to generate it (`minify-data.js`).

Using the minified data file will improve the performance of your application by reducing the amount of data that needs to be read from disk or transferred over the network.

### Using the Minified Data

To use the minified data, update your application code to load `tarotdeck.min.json` instead of `tarotdeck`.

**Example:**

```javascript
// Before
const tarotDeck = require('./tarotdeck');

// After
const tarotDeck = require('./tarotdeck.min.json');
```

### Updating the Minified Data

If you make changes to the `tarotdeck` data file, you will need to regenerate the minified version. You can do this by running the following command:

```bash
node minify-data.js
```

This will update `tarotdeck.min.json` with the latest changes from `tarotdeck`.
