## 2025-01-31 - Minifying JSON improves parsing performance
**Learning:** For small to medium JSON datasets (like the 13KB tarot deck), minifying the JSON by removing all whitespace can reduce the `JSON.parse` time by approximately 30% in Node.js. This is because the parser has fewer characters to scan and skip.
**Action:** Always provide minified versions of static JSON data assets for production use, especially when they are loaded and parsed frequently.
