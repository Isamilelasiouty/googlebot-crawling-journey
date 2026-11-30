# System Architecture & Technical Specifications (ARCHITECTURE.md)

## System Overview
"Inside Google's Crawling Journey" is an educational simulation and SEO showcase application built with Next.js App Router, TypeScript, Tailwind CSS, GSAP, Canvas 2D, and Web Speech API.

```
                                    +-----------------------------------------------+
                                    |                Next.js App Router             |
                                    |   (Server Components & Static Generation)     |
                                    +-----------------------+-----------------------+
                                                            |
                                  +-------------------------+-------------------------+
                                  |                                                   |
                                  v                                                   v
                    +---------------------------+                       +---------------------------+
                    |    Crawlable Web Pages    |                       |    Interactive Journey    |
                    |  - /                      |                       |  - 7 Cinematic Scenes     |
                    |  - /articles/[slug]       |                       |  - Real-time Audio/HUD    |
                    |  - /sitemap.xml           |                       |  - Dynamic Canvas Graph   |
                    |  - /robots.txt            |                       |  - Crawler Simulation     |
                    |  - BreadcrumbList JSON-LD |                       +-------------+-------------+
                    |  - Article JSON-LD        |                                     |
                    +---------------------------+                                     |
                                                                                      v
                                                                        +---------------------------+
                                                                        |  Internal Linking Engine  |
                                                                        |  - TF-IDF Semantic Match  |
                                                                        |  - Inbound/Outbound Graph |
                                                                        |  - Orphan Detector        |
                                                                        |  - Recommendation State   |
                                                                        +---------------------------+
```

## Directory Structure
```
├── app/
│   ├── layout.tsx              # Root layout with fonts, metadata, audio provider
│   ├── page.tsx                # Cinematic Home experience (11 sections)
│   ├── sitemap.ts              # Dynamic sitemap.xml generator
│   ├── robots.ts               # robots.txt generator
│   ├── articles/
│   │   ├── page.tsx            # Topic index & cluster overview
│   │   └── [slug]/
│   │       └── page.tsx        # Standalone crawlable article pages with real schema
├── components/
│   ├── scenes/                 # 7 Interactive replayable scenes
│   │   ├── Scene1GooglebotEnters.tsx
│   │   ├── Scene2DiscoveringLinks.tsx
│   │   ├── Scene3ContentRelationships.tsx
│   │   ├── Scene4OrphanProblem.tsx
│   │   ├── Scene5PublishArticle.tsx
│   │   ├── Scene6WholeWebsite.tsx
│   │   └── Scene7FinalStrategy.tsx
│   ├── graph/                  # Graph visualization & accessible fallback
│   │   ├── InteractiveGraph.tsx
│   │   ├── GraphCanvas.tsx
│   │   └── AccessibleGraphView.tsx
│   ├── narration/              # Audio & Subtitle orchestration
│   │   ├── AudioProvider.tsx
│   │   ├── NarrationDock.tsx
│   │   └── SubtitleBar.tsx
│   ├── crawler/                # Procedural Googlebot canvas / SVG drone
│   └── ui/                     # Badges, buttons, modals, navigation
├── content/
│   └── narration/              # Scene narration JSON with timestamps & keywords
│       ├── scene-1.json
│       ├── scene-2.json
│       ├── scene-3.json
│       ├── scene-4.json
│       ├── scene-5.json
│       ├── scene-6.json
│       └── scene-7.json
├── data/
│   ├── articles.json           # Comprehensive article dataset
│   └── site-graph.json         # Initial nodes & links
├── lib/
│   ├── engine/
│   │   ├── internal-linking.ts # TF-IDF, orphan detector, link suggestions
│   │   └── internal-linking.test.ts
│   ├── audio/
│   │   └── speech.ts           # Speech synthesis & playback helpers
│   └── utils.ts
└── docs/
    ├── AUDIO.md                # TTS guide & audio architecture
    ├── DECISIONS.md            # Technical log & ADRs
    ├── DESIGN_NOTES.md         # Loopsii reference & visual system
    └── LIGHTHOUSE.md           # Core Web Vitals audit & performance notes
```

## Performance & Accessibility Commitments
1. **Zero Layout Shift (CLS < 0.05)**: Explicit aspect ratios, fixed telemetry docks, reserved image/canvas heights.
2. **Speed Index & LCP (< 2.0s)**: Pre-compiled static HTML, zero blocking fonts, critical CSS inlining.
3. **Accessibility (WCAG 2.1 AA)**:
   - Full keyboard navigation for interactive scenes and graph nodes.
   - Screen-reader friendly alternative view (`AccessibleGraphView.tsx`) with clear hierarchical lists.
   - Native `prefers-reduced-motion` support disabling canvas particle trails and camera zooms.
   - High contrast ratios (minimum 4.5:1 for body copy, 7:1 for headers).
