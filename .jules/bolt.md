# Bolt's Performance Journal ⚡

## 2025-02-03 - Efficient Unique Card Selection
**Learning:** In the Tarot API, picking $k$ unique cards from a 78-item deck using a `Set` to track indices is more efficient ($O(k)$) than cloning the deck and using `splice` ($O(N)$). This optimization reduces CPU and memory pressure during high-concurrency card draws.
**Action:** Use `Set`-based index tracking for unique selection from static arrays.
