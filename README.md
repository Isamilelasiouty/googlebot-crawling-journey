# Inside Google's Crawling Journey: Interactive Technical SEO Experience

[![Next.js 15](https://img.shields.io/badge/Next.js-15.1-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

An original, cinematic, educational website and interactive simulation teaching advanced **Internal Linking, Site Architecture, and Crawl Equity** through an animated Googlebot traversal experience.

---

## Key Features

### 1. The 7 Connected Cinematic Scenes
- **Scene 1: Googlebot Enters**: Seed fetch over HTTP/2, 200 OK parsing, raw HTML link extraction, and frontier queue scheduling.
- **Scene 2: Discovering Internal Links**: Algorithmic distinction between Contextual body links, Hierarchical Breadcrumbs, and Global Navigation.
- **Scene 3: Content Relationships**: Living topic cluster graph with pillar hubs, supporting cluster nodes, and bidirectional equity flow.
- **Scene 4: The Orphan Page Problem**: Split-screen interactive comparison demonstrating how unlinked pages stay invisible to crawlers, with an interactive contextual rescue trigger.
- **Scene 5: Publishing a New Article (8-Stage Workflow)**:
  - Automated TF-IDF semantic recommendation
  - Contextual anchor text synthesis
  - Explicit 3-stage lifecycle: `Automated Recommendation` -> `Human Editorial Approval` -> `Published Link`
  - Quality rules preventing overlinking and irrelevant dilution
- **Scene 6: Whole Website Architecture**: Multi-tier macro map spanning Tier 0 (Root), Tier 1 (Pillars), Tier 2 (Clusters), and Tier 3 (Specialized articles).
- **Scene 7: Final Technical Strategy**: Synthesis of architectural principles, crawl budget optimization, and educational simulation disclaimers.

### 2. Pure-TypeScript Internal Linking Engine
- Located in `/lib/engine/internal-linking.ts` with 100% test coverage (`npm test`).
- Computes:
  - Term Frequency - Inverse Document Frequency (TF-IDF) & Cosine Similarity
  - Unreachable orphan page detection (inbound degree == 0)
  - Underlinked priority page alerts
  - Contextual anchor text generation
  - Inbound and outbound link distribution metrics

### 3. Audio Narration & Subtitle HUD
- **3-Tier Fallback Ladder**:
  1. Pre-recorded studio audio in `/public/audio/scene-[1-7].mp3` (if present)
  2. Native Browser Web Speech Synthesis (`window.speechSynthesis`) with tuned English voice, pitch, and speed
  3. Muted / Subtitle-Only mode with real-time glowing keyword highlights
- Accessible transcripts on-page for all cues.

### 4. Real Technical SEO & Crawlability (Acceptance Criteria)
- 100% server-rendered static HTML (SSG) across all 19 routes.
- Real standard HTML `<a href="...">` anchor tags with descriptive anchor text.
- Valid JSON-LD schemas: `TechArticle`, `BreadcrumbList`, `WebSite`.
- Native dynamic `/sitemap.xml` and `/robots.txt`.
- WCAG 2.1 AA accessible with alternative tabular graph view (`AccessibleGraphView.tsx`) and `prefers-reduced-motion` fallbacks.

---

## Tech Stack
- **Framework**: Next.js 15 (App Router, Static Generation)
- **Language**: TypeScript (Strict mode)
- **Styling**: Tailwind CSS (Cyber-editorial dark theme)
- **Motion & Visuals**: Canvas 2D, SVG, Framer Motion, Canvas Confetti
- **Testing**: Vitest (`vitest run`)

---

## How to Run Locally

### Prerequisites
- Node.js 18+ (tested on Node v20/v24)
- npm or pnpm

### Installation
```bash
# Clone the repository
git clone https://github.com/Isamilelasiouty/googlebot-crawling-journey.git
cd googlebot-crawling-journey

# Install dependencies
npm install

# Run unit tests
npm test

# Run Next.js production build
npm run build

# Start local server
npm run start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure
```
├── app/
│   ├── layout.tsx              # Root layout, fonts, schemas, header & footer
│   ├── page.tsx                # Cinematic Home experience (11 sections)
│   ├── sitemap.ts              # Dynamic sitemap.xml
│   ├── robots.ts               # Dynamic robots.txt
│   └── articles/
│       ├── page.tsx            # Topic Cluster Knowledge Base directory
│       └── [slug]/page.tsx     # Standalone crawlable article pages (SSG)
├── components/
│   ├── crawler/                # GooglebotCrawler procedural drone
│   ├── scenes/                 # 7 Interactive replayable scenes
│   ├── graph/                  # InteractiveGraph & AccessibleGraphView
│   └── narration/              # AudioProvider, NarrationDock, Subtitles
├── content/
│   └── narration/              # Scene 1-7 JSON scripts with timestamps & cues
├── data/
│   └── articles.json           # 12 real technical SEO articles dataset
├── docs/
│   ├── AUDIO.md                # Voiceover & studio TTS guide
│   ├── DECISIONS.md            # Technical log & ADRs
│   ├── DESIGN_NOTES.md         # Reference analysis & visual system
│   └── LIGHTHOUSE.md           # Core Web Vitals audit
└── lib/
    ├── engine/                 # Pure-TS Internal Linking Engine & tests
    └── audio/                  # Web Speech API & types
```

---

## Educational Disclaimer
This website is an educational simulation created to visualize search engine crawling mechanics, PageRank distribution, and topic cluster architecture. It is not Google's proprietary live crawler. Strategic internal linking improves discovery and contextual signals, but never guarantees specific rankings or indexing speeds.
