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

---

## ⚡ Performance

This repository includes two data files for the tarot deck:

- `tarotdeck`: A formatted JSON file for easy reading and editing.
- `tarotdeck.min.json`: A minified JSON file with whitespace removed, resulting in a smaller file size.

For production environments, it is highly recommended to load `tarotdeck.min.json` to reduce the application's memory footprint and improve initial load times. The original `tarotdeck` file should be used for development and data maintenance purposes.

**Example Implementation:**

Here is a pseudo-code example of how to conditionally load the correct data file in a Node.js application:

```javascript
const fs = require('fs');

// Determine the correct file path based on the environment
const isProduction = process.env.NODE_ENV === 'production';
const tarotDeckPath = isProduction ? './tarotdeck.min.json' : './tarotdeck';

// Load the tarot deck data
const tarotDeck = JSON.parse(fs.readFileSync(tarotDeckPath, 'utf8'));

// The application can now use the tarotDeck object
console.log(`Loaded ${tarotDeck.length} cards.`);
```
