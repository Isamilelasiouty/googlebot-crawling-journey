'use client';

import React, { useState, useEffect } from 'react';
import { useAudioNarration } from '@/components/narration/AudioProvider';
import { Play, RotateCcw, Link2, Compass, Layers, FileText } from 'lucide-react';

export const Scene2DiscoveringLinks: React.FC = () => {
  const { currentSceneId, isPlaying, currentTime, playScene, replayScene } = useAudioNarration();
  const [activeLinkType, setActiveLinkType] = useState<string>('contextual');

  useEffect(() => {
    if (currentSceneId === 2 && isPlaying) {
      if (currentTime < 7) setActiveLinkType('navigation');
      else if (currentTime < 14) setActiveLinkType('contextual');
      else setActiveLinkType('breadcrumb');
    }
  }, [currentSceneId, isPlaying, currentTime]);

  const linkTypes = [
    {
      id: 'contextual',
      name: 'Contextual In-Body Link',
      signal: 'Maximum Semantic Weight',
      description:
        'Embedded directly within editorial paragraphs. Transmits rich entity co-occurrence, topical context, and passage-level PageRank.',
      exampleHtml:
        '<p>When organizing large sites, implementing a <a href="/articles/topic-clusters-hub-spoke-model">topic clusters hub-and-spoke model</a> clarifies topical depth.</p>',
      badgeColor: 'text-crawler-lime bg-crawler-lime/10 border-crawler-lime/30',
      weightScore: '9.8 / 10',
    },
    {
      id: 'breadcrumb',
      name: 'Hierarchical Breadcrumb',
      signal: 'Structural Taxonomy Signal',
      description:
        'Establishes explicit parent-child taxonomies. Informs search engines of directory depth and feeds BreadcrumbList rich snippets in search results.',
      exampleHtml:
        '<nav aria-label="Breadcrumb"><ol><li>Home</li> &gt; <li>Architecture</li> &gt; <li>Crawl Equity</li></ol></nav>',
      badgeColor: 'text-crawler-cyan bg-crawler-cyan/10 border-crawler-cyan/30',
      weightScore: '8.4 / 10',
    },
    {
      id: 'navigation',
      name: 'Global Header Navigation',
      signal: 'Discovery & Crawl Pathway',
      description:
        'Repeated boilerplate header links. Vital for initial discovery of top-level hubs, but carries diluted topical signal compared to body text.',
      exampleHtml:
        '<header><nav><a href="/articles">Knowledge Base</a></nav></header>',
      badgeColor: 'text-zinc-400 bg-zinc-800 border-zinc-700',
      weightScore: '6.5 / 10',
    },
  ];

  const currentType = linkTypes.find((t) => t.id === activeLinkType) || linkTypes[0];

  return (
    <section
      id="scene-2"
      className="relative rounded-3xl bg-zinc-950/80 border border-zinc-800/80 p-6 md:p-10 shadow-2xl backdrop-blur-xl overflow-hidden"
      aria-labelledby="scene-2-heading"
    >
      {/* Header */}
      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80 mb-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-crawler-lime mb-1">
            <span className="w-2 h-2 rounded-full bg-crawler-lime animate-ping" />
            <span>SCENE 02 / 07 · HYPERLINK TYPOLOGY & SEMANTICS</span>
          </div>
          <h2 id="scene-2-heading" className="text-2xl md:text-3xl font-extrabold text-zinc-100 tracking-tight">
            Discovering Internal Links: Link Types & Algorithmic Value
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => playScene(2)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-crawler-lime text-zinc-950 font-bold font-mono text-xs hover:bg-crawler-emerald transition-all shadow-[0_0_12px_rgba(196,240,65,0.3)]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>PLAY SCENE 2</span>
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

      {/* Interactive Selection Tabs - No overlapping pills */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
        {linkTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setActiveLinkType(type.id)}
            className={`p-4 rounded-2xl border text-left transition-all ${
              activeLinkType === type.id
                ? 'bg-zinc-900 border-crawler-lime shadow-[0_0_15px_rgba(196,240,65,0.15)]'
                : 'bg-zinc-950/60 border-zinc-800/80 hover:border-zinc-700'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border leading-tight ${type.badgeColor}`}>
                {type.signal}
              </span>
              <span className="font-mono text-xs font-bold text-zinc-300 shrink-0 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                {type.weightScore}
              </span>
            </div>
            <h3 className="font-bold text-sm text-zinc-100 mt-1">{type.name}</h3>
          </button>
        ))}
      </div>

      {/* Main Link Inspection Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-zinc-900/40 border border-zinc-800/60 p-6 md:p-8">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-crawler-cyan font-bold uppercase">
            <Link2 className="w-4 h-4" />
            <span>Algorithmic Weight & Context</span>
          </div>
          <h4 className="text-xl md:text-2xl font-bold text-zinc-100">{currentType.name}</h4>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            {currentType.description}
          </p>

          <div className="pt-2">
            <span className="text-xs font-mono text-zinc-500 uppercase">Semantic Transmission Value:</span>
            <div className="mt-1 w-full h-3 rounded-full bg-zinc-950 overflow-hidden border border-zinc-800">
              <div
                className="h-full bg-gradient-to-r from-crawler-cyan to-crawler-lime transition-all duration-500"
                style={{
                  width: activeLinkType === 'contextual' ? '98%' : activeLinkType === 'breadcrumb' ? '84%' : '65%',
                }}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-5 font-mono text-xs space-y-3">
            <div className="flex items-center justify-between text-zinc-500 pb-2 border-b border-zinc-900">
              <span>RAW HTML PARSER VIEW</span>
              <span className="text-crawler-lime">VALID SYNTAX</span>
            </div>
            <pre className="text-zinc-300 overflow-x-auto p-3 rounded-lg bg-zinc-900/80 leading-relaxed font-mono text-[11px]">
              <code>{currentType.exampleHtml}</code>
            </pre>
            <div className="flex items-center gap-2 text-[11px] text-zinc-500 pt-1">
              <Compass className="w-3.5 h-3.5 text-crawler-cyan" />
              <span>Googlebot extracts passage context and destination anchor targets directly.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
