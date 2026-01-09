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

## 🚀 Performance

The tarot deck data is stored in a human-readable JSON file (`tarotdeck`). For production environments, it is recommended to minify this file to reduce the payload size and improve API response times.

A script is provided to generate this minified file as part of a build process:

```bash
node scripts/minify-json.js tarotdeck
```

This command will create a `tarotdeck.min` file. The application code should be configured to use `tarotdeck.min` in a production environment, while continuing to use the original `tarotdeck` file in development for easier debugging and readability.
