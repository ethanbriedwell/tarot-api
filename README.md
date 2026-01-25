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

## 💾 Data Files

This repository includes two data files for the tarot deck:

- **`tarotdeck`**: A formatted, human-readable JSON file for development, editing, or review.
- **`tarotdeck.min.json`**: A minified JSON file for production use. It has a smaller file size, which reduces server load and speeds up data parsing.

For the best performance, use `tarotdeck.min.json` in your application.
