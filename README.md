# 🔮 Tarot Card Draw API (Bolt-Optimized ⚡)

This is a high-performance, zero-dependency Node.js API that returns randomly drawn tarot cards with upright or reversed meanings.

---

## ⚡ Performance Optimizations

This API has been optimized by **Bolt**:

- **O(k) Selection:** Card selection uses a `Set`-based algorithm to pick unique cards in $O(k)$ time. This avoids the $O(N)$ overhead of cloning and splicing the entire deck for every request.
- **Zero Dependencies:** Built with the native Node.js `http` module to minimize memory footprint and eliminate framework overhead.
- **In-Memory Caching:** The tarot deck is loaded and parsed once at startup, eliminating redundant disk I/O.

---

## ✨ Features

- Draw 1–10 random tarot cards
- Supports reversed card meanings
- Uses a full 78-card tarot deck
- Lightweight and fast

---

## 📦 Installation & Usage

```bash
git clone https://github.com/YOUR_USERNAME/tarot-api.git
cd tarot-api
npm install
npm start
```

### Endpoints

- **GET /draw?count=N**: Draw 1-10 cards (default 1).
- **GET /health**: Health check endpoint.
