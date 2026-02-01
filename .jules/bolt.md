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
