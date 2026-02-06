# Bolt's Performance Journal ⚡

## 2025-02-06 - Initial Setup & Base Learnings
**Learning:** In high-throughput Node.js APIs, zero-dependency `http` module is significantly faster than Express. Manual string manipulation for URL parsing (indexOf/slice) outperforms `new URL()` by ~25x. Pre-computing JSON strings for immutable data and joining them for responses avoids repeated `JSON.stringify()` overhead.
**Action:** Use these patterns as the baseline for the Tarot API.

## 2025-02-06 - Fragile Optimizations
**Learning:** Over-optimizing query parameter parsing with `indexOf('count=')` is dangerous as it matches substrings like `discount=`. Standard APIs like `URLSearchParams` are safer and their overhead is negligible compared to the risk of bugs. Also, manual JSON construction should be balanced with readability.
**Action:** Prioritize robustness for URL parsing. Use template literals for response construction as a middle ground between `JSON.stringify` and manual concatenation.
