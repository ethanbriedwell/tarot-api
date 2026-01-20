## 2024-05-21 - Do Not Minify Source Data Files

**Learning:** Minifying source data files (e.g., JSON, XML) directly in the repository is an anti-pattern. While it reduces file size, it severely degrades readability and maintainability, making it difficult for developers to inspect, debug, or modify the data. The negligible performance gain is not worth the significant cost to developer experience.

**Action:** Minification should be part of a build or deployment process, not applied to source files under version control. I will no longer propose minifying source data files as a performance optimization.
