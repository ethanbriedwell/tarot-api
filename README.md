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

## 🚀 Performance

For production environments, it is recommended to use the minified data file `tarotdeck.min.json` to reduce file size and improve parsing speed. The original `tarotdeck` file is formatted for readability during development.

### Implementation Example

Here's an example of how you might load the appropriate data file in a Node.js application:

```javascript
const fs = require('fs');

const isProduction = process.env.NODE_ENV === 'production';
const dataPath = isProduction ? './tarotdeck.min.json' : './tarotdeck';

const tarotDeck = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

// Your application logic here...
```

---

## 📦 Installation

```bash
git clone https://github.com/YOUR_USERNAME/tarot-api.git
cd tarot-api
npm install
