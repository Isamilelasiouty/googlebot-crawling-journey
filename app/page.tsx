import React from 'react';
import Link from 'next/link';
import { GooglebotCrawler } from '@/components/crawler/GooglebotCrawler';
import { Scene1GooglebotEnters } from '@/components/scenes/Scene1GooglebotEnters';
import { Scene2DiscoveringLinks } from '@/components/scenes/Scene2DiscoveringLinks';
import { Scene3ContentRelationships } from '@/components/scenes/Scene3ContentRelationships';
import { Scene4OrphanProblem } from '@/components/scenes/Scene4OrphanProblem';
import { Scene5PublishArticle } from '@/components/scenes/Scene5PublishArticle';
import { Scene6WholeWebsite } from '@/components/scenes/Scene6WholeWebsite';
import { Scene7FinalStrategy } from '@/components/scenes/Scene7FinalStrategy';
import { InteractiveGraph } from '@/components/graph/InteractiveGraph';
import rawArticles from '@/data/articles.json';
import {
  Compass,
  ArrowRight,
  ShieldCheck,
  Zap,
  Network,
  Cpu,
  Layers,
  Sparkles,
  Terminal,
  Activity,
  CheckCircle2,
  FileCode,
  Gauge,
} from 'lucide-react';

export default function HomePage() {
  const pillarArticle = rawArticles.find((a) => a.type === 'pillar');

  return (
    <div className="space-y-24 md:space-y-36 pb-24 overflow-x-hidden">
      {/* ============================================================== */}
      {/* SECTION 1: CINEMATIC HERO */}
      {/* ============================================================== */}
      <section
        id="hero"
        aria-label="Hero Section"
        className="relative min-h-[92vh] flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 pt-28 overflow-hidden"
      >
        {/* Optical Background Mesh */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(196,240,65,0.12),rgba(255,255,255,0))] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#181b24_1px,transparent_1px),linear-gradient(to_bottom,#181b24_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

        {/* Live Telemetry Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-crawler-lime/40 text-crawler-lime font-mono text-xs mb-8 shadow-[0_0_20px_rgba(196,240,65,0.2)]">
          <span className="w-2 h-2 rounded-full bg-crawler-lime animate-ping" />
          <span>SIMULATED CRAWLER ENGINE ACTIVE · 12 INDEXABLE DOCUMENTS</span>
        </div>

        {/* Procedural Googlebot Drone */}
        <div className="my-4">
          <GooglebotCrawler size={96} status="extracting" />
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-zinc-100 tracking-tight max-w-5xl leading-[1.08] mb-6">
          Inside Google&apos;s <span className="text-crawler-lime">Crawling Journey</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-2xl text-zinc-400 font-normal max-w-3xl leading-relaxed mb-10">
          How Search Engines Discover, Crawl, Understand, and Connect Your Website Through
          Advanced Internal Linking and Site Architecture.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono">
          <Link
            href="#scenes"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-crawler-lime text-zinc-950 font-bold hover:bg-crawler-emerald transition-all shadow-[0_0_25px_rgba(196,240,65,0.35)]"
          >
            <Compass className="w-4 h-4" />
            <span>START 7-SCENE SIMULATION</span>
          </Link>
          <Link
            href="#interactive-graph"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900 border border-zinc-700 hover:border-crawler-cyan text-zinc-200 hover:text-crawler-cyan transition-all"
          >
            <Network className="w-4 h-4 text-crawler-cyan" />
            <span>LAUNCH GRAPH LAB</span>
          </Link>
          <Link
            href="/articles"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-zinc-400 hover:text-zinc-100 transition-all"
          >
            <span>KNOWLEDGE BASE (12 REAL ARTICLES)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Live HTTP Status Bar */}
        <div className="mt-16 w-full max-w-3xl rounded-xl bg-zinc-950/80 border border-zinc-800/80 p-3 font-mono text-[11px] text-zinc-400 flex flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-zinc-300">
            <Terminal className="w-3.5 h-3.5 text-crawler-lime" />
            HTTP/2 200 OK · Seed: /
          </span>
          <span className="text-zinc-500">Render: Static Pre-render (SSG)</span>
          <span className="text-crawler-cyan">Frontier Status: 0 Orphans Detected in Core Hub</span>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 2: ENTER GOOGLE'S CRAWLING WORLD */}
      {/* ============================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-surface border border-surface-border p-8 md:p-14 space-y-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono font-bold text-crawler-lime uppercase tracking-widest flex items-center gap-2">
              <Activity className="w-4 h-4" />
              02 · FOUNDATIONAL ARCHITECTURE
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-100 tracking-tight">
              The Three Pillars of Search Engine Operation
            </h2>
            <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
              Before a page can ever rank, Googlebot must successfully discover its URL, schedule it within the frontier queue, fetch the document over HTTP, and parse its internal links.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="p-6 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-crawler-cyan/10 border border-crawler-cyan/30 flex items-center justify-center font-mono font-bold text-crawler-cyan text-xs">
                01
              </div>
              <h3 className="text-lg font-bold text-zinc-100">CRAWLING</h3>
              <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                Googlebot fetches HTML documents across known seed URLs, sitemaps, and discovered hyperlinks, continuously populating the crawl frontier queue.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-crawler-purple/10 border border-crawler-purple/30 flex items-center justify-center font-mono font-bold text-crawler-purple text-xs">
                02
              </div>
              <h3 className="text-lg font-bold text-zinc-100">PARSING & INDEXING</h3>
              <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                The Web Rendering Service renders the DOM, extracts textual passages, maps entities, evaluates schema markup, and calculates internal PageRank equity.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-crawler-lime/10 border border-crawler-lime/30 flex items-center justify-center font-mono font-bold text-crawler-lime text-xs">
                03
              </div>
              <h3 className="text-lg font-bold text-zinc-100">RANKING & SERVING</h3>
              <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                When a user submits a query, algorithms match intent against indexed topic clusters. Documents supported by robust internal architecture rank with higher confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 3: SCENE 1 - GOOGLEBOT ENTERS */}
      {/* ============================================================== */}
      <div id="scenes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <Scene1GooglebotEnters />
      </div>

      {/* ============================================================== */}
      {/* SECTION 4: SCENE 2 - DISCOVERING INTERNAL LINKS */}
      {/* ============================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Scene2DiscoveringLinks />
      </div>

      {/* ============================================================== */}
      {/* SECTION 5: SCENE 3 - CONTENT RELATIONSHIPS */}
      {/* ============================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Scene3ContentRelationships />
      </div>

      {/* ============================================================== */}
      {/* SECTION 6: SCENE 4 - THE ORPHAN PAGE PROBLEM */}
      {/* ============================================================== */}
      <div id="orphan-problem" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <Scene4OrphanProblem />
      </div>

      {/* ============================================================== */}
      {/* SECTION 7: SCENE 5 - NEW ARTICLE PUBLISHING WORKFLOW */}
      {/* ============================================================== */}
      <div id="publishing-workflow" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <Scene5PublishArticle />
      </div>

      {/* ============================================================== */}
      {/* SECTION 8: ADVANCED INTERNAL LINKING STRATEGY */}
      {/* ============================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-8 md:p-14 space-y-10">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono font-bold text-crawler-cyan uppercase tracking-widest flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              08 · ALGORITHMIC RIGOR
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-100 tracking-tight">
              Advanced Internal Linking Strategy & Equity Distribution
            </h2>
            <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
              Modern search engines evaluate internal links mathematically. Arbitrary linking degrades topical relevance, while disciplined architectures amplify topical authority.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-3">
              <h3 className="text-sm font-mono font-bold text-crawler-lime uppercase">
                1. Anchor Diversity
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Vary anchor phrases naturally. Descriptive phrases like &quot;topic clusters hub-and-spoke model&quot; outperform exact-match keyword stuffing.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-3">
              <h3 className="text-sm font-mono font-bold text-crawler-cyan uppercase">
                2. Click Depth &lt; 3
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Ensure every strategic document is reachable within 2 or 3 hops from the homepage. Deep URLs experience severe crawl latency.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-3">
              <h3 className="text-sm font-mono font-bold text-crawler-emerald uppercase">
                3. Topical Cohesion
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Only cross-link articles sharing validated semantic entity overlap. Never inject irrelevant links merely to inflate internal link counts.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 space-y-3">
              <h3 className="text-sm font-mono font-bold text-crawler-amber uppercase">
                4. Link Pruning
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Audit legacy 301 redirect chains within internal links. Keep pathways direct to 200 OK canonical targets to conserve crawl budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 9: INTERACTIVE WEBSITE CONTENT GRAPH (GRAPH LAB) */}
      {/* ============================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <InteractiveGraph />
      </div>

      {/* ============================================================== */}
      {/* SECTION 10: SCENE 6 - MACRO SITE ARCHITECTURE */}
      {/* ============================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Scene6WholeWebsite />
      </div>

      {/* ============================================================== */}
      {/* SECTION 11: SCENE 7 - FINAL STRATEGIC SYNTHESIS & DISCLAIMER */}
      {/* ============================================================== */}
      <div id="strategy" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <Scene7FinalStrategy />
      </div>
    </div>
  );
}
