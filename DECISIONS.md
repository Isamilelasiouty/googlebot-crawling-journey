# Architectural Decisions & Technical Log (DECISIONS.md)

This document records all architectural decisions, trade-offs, and technical standards established for **Inside Google's Crawling Journey**.

---

### Decision 1: Framework & Rendering Architecture
- **Decision**: Next.js 15 (App Router) with Static Site Generation (SSG) and Server Components.
- **Rationale**:
  - Technical SEO demands real server-rendered HTML for all pages. Every pillar article, topic cluster page, breadcrumb, and anchor tag is rendered directly in initial HTML without requiring client JavaScript execution for Googlebot discovery.
  - Client components are strictly reserved for interactive canvas visualizations, audio orchestration, and GSAP/Framer animations.
- **Alternative Considered**: Pure Vite SPA. Rejected because client-rendered SPAs violate core SEO acceptance criteria and do not demonstrate real-world server-rendered crawlability.

---

### Decision 2: Motion, Canvas, and Performance Strategy
- **Decision**: GSAP + ScrollTrigger for scroll-pinned cinematic sequences; HTML5 Canvas & SVG for real-time crawler paths and node physics; Framer Motion for micro-interactions; Lenis for smooth scroll.
- **Rationale**:
  - Canvas 2D provides guaranteed 60 FPS performance on both mobile and desktop without heavy WebGL memory overhead.
  - Lightweight and battery-friendly; avoids huge multi-megabyte 3D model bundles.
  - Full support for `prefers-reduced-motion`: When active, GSAP animations and canvas physics transition to instant, accessible step-based layouts with no disorienting motion.

---

### Decision 3: Audio & Subtitle Engine Architecture
- **Decision**: Multi-tiered `AudioProvider` abstraction with fallback ladder:
  1. High-fidelity pre-rendered MP3 voiceover assets in `/public/audio/scene-[1-7].mp3` (if present).
  2. Native Browser Web Speech Synthesis (`window.speechSynthesis`) with carefully tuned English voice, pitch (`1.0`), and rate (`0.95`).
  3. Muted / Subtitle-Only mode with high-contrast real-time keyword highlighting synced to timeline durations.
- **Rationale**: Ensures zero dependency on external paid API keys or cloud runtime quotas while delivering an immersive voice experience for all users out-of-the-box.

---

### Decision 4: Internal Linking Engine Algorithmic Design
- **Decision**: Pure-TypeScript deterministic graph & TF-IDF engine (`/lib/engine/internal-linking.ts`):
  - Tokenization, stop-word filtering, and cosine similarity across article titles, headings, and excerpts.
  - Graph traversal to identify unreachable orphan nodes (inbound degree == 0) and underlinked priority pages.
  - Link recommendation engine enforcing quality gates:
    - Minimum semantic similarity threshold (>= 0.35)
    - Maximum outgoing suggestions per article (prevent link spam / dilution)
    - Contextual anchor text synthesis based on target page entity topics
  - Three distinct lifecycle states: `RECOMMENDED`, `APPROVED`, `PUBLISHED`.
- **Rationale**: Demonstrates genuine computer science principles behind search engine knowledge extraction and modern CMS automation.

---

### Decision 5: SEO & Schema Validation
- **Decision**:
  - Full JSON-LD structured data for `WebSite`, `Article`, `BreadcrumbList`, and `FAQPage`.
  - Native `/sitemap.xml` and `/robots.txt` generated via Next.js dynamic metadata routes.
  - Semantic HTML5 (`<main>`, `<article>`, `<nav>`, `<aside>`, `<header>`, `<footer>`, single `<h1>` per page, sequential `<h2>` / `<h3>`).
  - No synthetic "guaranteed rankings" claims; explicit educational simulation disclaimers throughout the UI.
