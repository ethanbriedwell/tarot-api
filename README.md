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

## 🚀 Building for Production

This project includes a large JSON data file (`tarotdeck`) that contains all the card meanings. To optimize performance in a production environment, you can generate a minified version of this file by running the following command:

```bash
npm run build
```

This will generate `tarotdeck.min.json`, a minified version of the `tarotdeck` data file. This file is a build artifact and is not checked into source control.

To achieve a performance improvement, the application's source code (not included in this repository) must be modified to load `tarotdeck.min.json` in a production environment instead of the original `tarotdeck` file. This will reduce the application's data loading time.
