'use client';

import React, { useState, useEffect } from 'react';
import { useAudioNarration } from '@/components/narration/AudioProvider';
import { GooglebotCrawler } from '@/components/crawler/GooglebotCrawler';
import { Play, RotateCcw, Map, Compass, Network, Eye } from 'lucide-react';

export const Scene6WholeWebsite: React.FC = () => {
  const { currentSceneId, isPlaying, currentTime, playScene, replayScene } = useAudioNarration();
  const [activeZone, setActiveZone] = useState<'root' | 'pillar' | 'cluster' | 'all'>('all');

  useEffect(() => {
    if (currentSceneId === 6 && isPlaying) {
      if (currentTime < 7) setActiveZone('root');
      else if (currentTime < 15) setActiveZone('pillar');
      else setActiveZone('cluster');
    }
  }, [currentSceneId, isPlaying, currentTime]);

  const siteTiers = [
    {
      level: 'Tier 0: Root / Home',
      nodes: ['Homepage (/)', 'Global Nav', 'Sitemap.xml'],
      color: 'border-crawler-lime text-crawler-lime bg-crawler-lime/10',
    },
    {
      level: 'Tier 1: Core Pillar Hubs',
      nodes: ['Site Architecture Pillar', 'Topic Clusters Pillar'],
      color: 'border-crawler-cyan text-crawler-cyan bg-crawler-cyan/10',
    },
    {
      level: 'Tier 2: Cluster Subtopics',
      nodes: [
        'Contextual Links',
        'Anchor Text Diversity',
        'Internal Link Equity',
        'Orphan Page Rescue',
        'Crawl Budget Latency',
        'Breadcrumb Taxonomies',
      ],
      color: 'border-zinc-700 text-zinc-300 bg-zinc-900',
    },
    {
      level: 'Tier 3: Specialized Content',
      nodes: [
        'Faceted Navigation Traps',
        'Forgotten SEO Checklist',
        'Content Decay Auditing',
      ],
      color: 'border-zinc-800 text-zinc-400 bg-zinc-950',
    },
  ];

  return (
    <section
      id="scene-6"
      className="relative rounded-3xl bg-zinc-950/80 border border-zinc-800/80 p-6 md:p-10 shadow-2xl backdrop-blur-xl overflow-hidden"
      aria-labelledby="scene-6-heading"
    >
      {/* Header */}
      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80 mb-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-crawler-cyan mb-1">
            <span className="w-2 h-2 rounded-full bg-crawler-cyan animate-ping" />
            <span>SCENE 06 / 07 · MACRO ARCHITECTURE CONSTELLATION</span>
          </div>
          <h2 id="scene-6-heading" className="text-2xl md:text-3xl font-extrabold text-zinc-100 tracking-tight">
            The Whole Website: Multi-Tier Architectural Map
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => playScene(6)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-crawler-lime text-zinc-950 font-bold font-mono text-xs hover:bg-crawler-emerald transition-all shadow-[0_0_12px_rgba(196,240,65,0.3)]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>PLAY SCENE 6</span>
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

      {/* Interactive Zone Filter */}
      <div className="flex flex-wrap items-center gap-2 mb-6 text-xs font-mono">
        <span className="text-zinc-500 uppercase mr-2">Focus Layer:</span>
        {(['all', 'root', 'pillar', 'cluster'] as const).map((z) => (
          <button
            key={z}
            onClick={() => setActiveZone(z)}
            className={`px-3 py-1.5 rounded-lg border transition-all ${
              activeZone === z
                ? 'bg-crawler-cyan/20 border-crawler-cyan text-crawler-cyan font-bold'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {z.toUpperCase()} FOCUS
          </button>
        ))}
      </div>

      {/* Architectural Hierarchy Map */}
      <div className="relative rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-6 md:p-8 space-y-8 overflow-hidden">
        {/* Floating Googlebot Drone Indicator */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <GooglebotCrawler size={36} status="parsing" />
            <div className="font-mono text-xs">
              <span className="text-zinc-500">SIMULATED CRAWL POSITION:</span>{' '}
              <span className="text-crawler-lime font-bold">
                {activeZone === 'root'
                  ? 'Traversing Tier 0 (Root)'
                  : activeZone === 'pillar'
                  ? 'Traversing Tier 1 (Pillar Hubs)'
                  : 'Circulating Tier 2 & 3 (Cluster Nodes)'}
              </span>
            </div>
          </div>
          <span className="font-mono text-xs text-zinc-500">Max Hop Depth: 3 hops</span>
        </div>

        {/* Tiers Visualizer */}
        <div className="space-y-6">
          {siteTiers.map((tier, idx) => (
            <div key={idx} className="space-y-2">
              <div className="font-mono text-xs text-zinc-400 font-bold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-600" />
                <span>{tier.level}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {tier.nodes.map((nodeName, nIdx) => (
                  <div
                    key={nIdx}
                    className={`px-3 py-2 rounded-xl border text-xs font-mono transition-all hover:scale-105 cursor-default ${tier.color}`}
                  >
                    {nodeName}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-500">
          <span>Total Nodes: 12 Documents</span>
          <span>Zero Dead Ends · 100% Crawl Reachability</span>
        </div>
      </div>
    </section>
  );
};
