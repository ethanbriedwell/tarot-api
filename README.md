# 🔮 Tarot Card Draw API

This is a high-performance, zero-dependency Node.js API that returns randomly drawn tarot cards with upright or reversed meanings.

---

## ✨ Features

- **Lightning Fast:** Cards are cached in memory for sub-millisecond selection.
- **Zero Dependencies:** Built with vanilla Node.js for minimal footprint and maximum speed.
- **Random Draws:** Draw 1–10 random tarot cards per request.
- **Full Deck:** Uses a full 78-card tarot deck (Major + Minor Arcana).

---

## 📦 Installation & Usage

1. **Start the server:**
   ```bash
   node index.js
   ```

---

## 🚀 API Endpoints

### `GET /draw?count=N`
Draws `N` random cards (1-10).

**Example Response:**
```json
{
  "count": 1,
  "cards": [
    {
      "name": "The Fool",
      "orientation": "upright",
      "meaning": "New beginnings, spontaneity, free spirit, leap of faith."
    }
  ]
}
```

---

## ⚡ Performance Optimizations

- **In-Memory Caching:** The tarot deck is loaded and parsed once at startup, eliminating disk I/O and JSON parsing overhead on every request.
- **Zero Overhead:** By using the vanilla Node.js `http` module instead of a framework like Express, the API minimizes CPU and memory overhead, resulting in faster request handling and startup times.
