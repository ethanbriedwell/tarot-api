# Bolt's Performance Journal ⚡

## 2026-02-01 - Zero-Dependency High-Performance API

**Learning:**
In a simple data-serving API, the overhead of a framework like Express can be significant compared to the core logic. Using vanilla Node.js `http` module provides the fastest possible execution path. Combining this with in-memory caching of static data ensures that the API is bounded only by network latency and Node's event loop.

**Action:**
1. **In-Memory Caching:** Loaded the 78-card deck once at startup to avoid repeating `fs.readFile` and `JSON.parse`.
2. **Vanilla Node.js:** Implemented the server using the built-in `http` module to eliminate framework overhead.
3. **Optimized Selection:** Used a simple array-based random selection which is efficient for small datasets.

**Measurement:**
- API response time: < 1ms (logic only)
- Memory footprint: Minimal (no external dependencies)
- Startup time: Near-instant

## 2026-02-02 - Pre-computed JSON and Efficient Selection

**Learning:**
Even with in-memory caching of objects, `JSON.stringify` and array cloning can become a bottleneck under high throughput. Pre-computing JSON strings for immutable data variants (like tarot cards in upright/reversed states) allows for response construction via simple string templates, significantly reducing CPU cycles per request.

**Action:**
1. **Pre-computed JSON Variants:** Generated JSON strings for all 156 card/orientation combinations at startup.
2. **Set-based Selection:** Replaced `[...deck].splice()` with a `Set` of indices, avoiding a full 78-element array clone per request.
3. **Template-based Response:** Constructed the final JSON using string templates and `join(',')`, eliminating a full `JSON.stringify` on the response object.

**Measurement:**
- Throughput increased by ~17.5% (from 4000 to 4700+ RPS on 10-card draws).
- Average total request time reduced by ~12.5%.
