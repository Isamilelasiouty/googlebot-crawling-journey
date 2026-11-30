'use client';

import React from 'react';
import { useAudioNarration } from '@/components/narration/AudioProvider';
import {
  Play,
  RotateCcw,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  HelpCircle,
  AlertTriangle,
  Info,
} from 'lucide-react';

export const Scene7FinalStrategy: React.FC = () => {
  const { playScene, replayScene } = useAudioNarration();

  const benefits = [
    {
      title: 'Accelerated URL Discovery',
      description:
        'Crawlers discover newly published content via natural internal link traversal without solely relying on XML sitemap reprocessing cycles.',
    },
    {
      title: 'Unambiguous Thematic Hierarchy',
      description:
        'Topic hubs and parent-child breadcrumbs clearly communicate to search engine parsers which documents are central authorities versus supporting subtopics.',
    },
    {
      title: 'Topical Entity Associations',
      description:
        'Context-rich anchor text within body copy establishes semantic co-occurrence across related entities, strengthening passage relevance.',
    },
    {
      title: 'Elimination of Orphan Risks',
      description:
        'Disciplined publishing workflows guarantee that every new asset receives intentional contextual incoming links before going live.',
    },
    {
      title: 'Optimized Crawl Efficiency',
      description:
        'Clean link structures prevent crawlers from expending crawl budget on dead ends, spider traps, or repetitive parameter loops.',
    },
  ];

  return (
    <section
      id="scene-7"
      className="relative rounded-3xl bg-zinc-950/80 border border-zinc-800/80 p-6 md:p-10 shadow-2xl backdrop-blur-xl overflow-hidden"
      aria-labelledby="scene-7-heading"
    >
      {/* Header */}
      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80 mb-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-crawler-emerald mb-1">
            <span className="w-2 h-2 rounded-full bg-crawler-emerald animate-ping" />
            <span>SCENE 07 / 07 · STRATEGIC SYNTHESIS & REALITY PRINCIPLES</span>
          </div>
          <h2 id="scene-7-heading" className="text-2xl md:text-3xl font-extrabold text-zinc-100 tracking-tight">
            Final Technical Strategy: Architecture Over Arbitrary Links
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => playScene(7)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-crawler-lime text-zinc-950 font-bold font-mono text-xs hover:bg-crawler-emerald transition-all shadow-[0_0_12px_rgba(196,240,65,0.3)]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>PLAY SCENE 7</span>
          </button>
          <button
            onClick={() => replayScene()}
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition-colors"
            title="Replay from start"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Comparison Grid: Disorganized vs Strategic */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Disorganized */}
        <div className="rounded-2xl bg-zinc-900/30 border border-zinc-800/80 p-6 space-y-4">
          <div className="flex items-center gap-2 text-crawler-orphan font-mono text-xs font-bold uppercase">
            <XCircle className="w-4 h-4" />
            <span>Disorganized Site Architecture</span>
          </div>
          <ul className="space-y-3 text-xs md:text-sm text-zinc-400">
            <li className="flex items-start gap-2">
              <span className="text-crawler-orphan font-bold">✕</span>
              <span>Random, uncurated internal links inserted arbitrarily to boost link counts.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-crawler-orphan font-bold">✕</span>
              <span>High percentage of orphan and near-orphan pages hidden 5+ clicks deep.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-crawler-orphan font-bold">✕</span>
              <span>Vague anchor text like &quot;click here&quot; or repetitive over-optimized exact matches.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-crawler-orphan font-bold">✕</span>
              <span>Crawl equity dilutes into parameter loops and non-canonical URLs.</span>
            </li>
          </ul>
        </div>

        {/* Strategic */}
        <div className="rounded-2xl bg-gradient-to-br from-zinc-900/60 to-zinc-950 border border-crawler-lime/30 p-6 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 text-crawler-lime font-mono text-xs font-bold uppercase">
            <CheckCircle2 className="w-4 h-4" />
            <span>Strategically Interconnected Ecosystem</span>
          </div>
          <ul className="space-y-3 text-xs md:text-sm text-zinc-300">
            <li className="flex items-start gap-2">
              <span className="text-crawler-lime font-bold">✓</span>
              <span>Intentional hub-and-spoke pillar architecture with bidirectional equity flow.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-crawler-lime font-bold">✓</span>
              <span>Every indexable document accessible within 2 to 3 hops from the root.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-crawler-lime font-bold">✓</span>
              <span>Descriptive, context-aware anchor text reinforcing entity definitions.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-crawler-lime font-bold">✓</span>
              <span>Automated recommendation pipeline with human editorial approval gates.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Strategic Benefits List */}
      <div className="mb-12">
        <h3 className="text-sm font-mono font-bold text-zinc-400 uppercase tracking-wider mb-6">
          Core Technical SEO Outcomes
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((b, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 space-y-2">
              <h4 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-crawler-lime" />
                {b.title}
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed">{b.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* MANDATORY HARD DISCLAIMER BANNER */}
      <div className="rounded-2xl bg-zinc-900 border border-zinc-700/80 p-6 text-xs font-mono space-y-3">
        <div className="flex items-center gap-2 text-crawler-amber font-bold uppercase">
          <AlertTriangle className="w-4 h-4" />
          <span>IMPORTANT TECHNICAL & EDUCATIONAL DISCLAIMER</span>
        </div>
        <p className="text-zinc-300 leading-relaxed">
          This application is an educational simulation designed to visualize the principles of web graph traversal, PageRank distribution, and semantic cluster architecture. It is not Google&apos;s real proprietary crawling software or a live indexing API.
        </p>
        <p className="text-zinc-400 leading-relaxed">
          <strong className="text-zinc-200">No Guarantees:</strong> Strategic internal linking improves discovery opportunities and architectural clarity, but it never guarantees specific search rankings, instant indexation, or faster crawl frequencies. Real-world site audits require production server logs, dedicated crawlers (e.g. Screaming Frog, custom headless spiders), and verified CMS datasets.
        </p>
      </div>
    </section>
  );
};
