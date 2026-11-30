'use client';

import React, { useState, useEffect } from 'react';
import { useAudioNarration } from '@/components/narration/AudioProvider';
import { Play, RotateCcw, AlertTriangle, CheckCircle2, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';

export const Scene4OrphanProblem: React.FC = () => {
  const { currentSceneId, isPlaying, currentTime, playScene, replayScene } = useAudioNarration();
  const [isRescued, setIsRescued] = useState<boolean>(false);

  useEffect(() => {
    if (currentSceneId === 4 && isPlaying) {
      if (currentTime < 15) setIsRescued(false);
      else setIsRescued(true);
    }
  }, [currentSceneId, isPlaying, currentTime]);

  return (
    <section
      id="scene-4"
      className="relative rounded-3xl bg-zinc-950/80 border border-zinc-800/80 p-6 md:p-10 shadow-2xl backdrop-blur-xl overflow-hidden"
      aria-labelledby="scene-4-heading"
    >
      {/* Header */}
      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80 mb-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-crawler-orphan mb-1">
            <span className="w-2 h-2 rounded-full bg-crawler-orphan animate-ping" />
            <span>SCENE 04 / 07 · ARCHITECTURAL DEFECT ANALYSIS</span>
          </div>
          <h2 id="scene-4-heading" className="text-2xl md:text-3xl font-extrabold text-zinc-100 tracking-tight">
            The Orphan Page Problem: Invisible High-Value Assets
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => playScene(4)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-crawler-lime text-zinc-950 font-bold font-mono text-xs hover:bg-crawler-emerald transition-all shadow-[0_0_12px_rgba(196,240,65,0.3)]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>PLAY SCENE 4</span>
          </button>
          <button
            onClick={() => {
              setIsRescued(false);
              replayScene();
            }}
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition-colors"
            title="Replay from start"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Split-Screen Interactive Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-8">
        {/* Left Side: Poorly Connected Architecture (Orphan Unreachable) */}
        <div className="rounded-2xl bg-zinc-900/40 border border-crawler-orphan/40 p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded bg-crawler-orphan/10 border border-crawler-orphan/30 text-crawler-orphan text-xs font-mono font-bold flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                POOR SITE ARCHITECTURE
              </span>
              <span className="font-mono text-xs text-zinc-500">0 Inbound Links</span>
            </div>

            <h3 className="text-lg font-bold text-zinc-100">
              The Stranded Orphan Page
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              The article exists in XML sitemaps, but has zero inbound internal links from any category or hub. Googlebot crawls the main site, but completely misses this page during organic traversal.
            </p>

            {/* Visual simulation of stranded node */}
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between text-zinc-500">
                <span>CRAWLER STATUS:</span>
                <span className="text-crawler-orphan font-bold">UNREACHABLE</span>
              </div>
              <div className="p-3 rounded bg-zinc-900 text-zinc-400 text-center border border-zinc-800">
                &lt;url&gt; /lost-technical-seo-checklist &lt;/url&gt;
                <div className="text-[11px] text-crawler-orphan mt-1">
                  [Error: No incoming crawl pathways found]
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-6 border-t border-zinc-800 text-xs font-mono text-zinc-500">
            Consequence: Slow indexation, zero internal PageRank, low topical relevance.
          </div>
        </div>

        {/* Right Side: Strategically Interconnected Architecture (Rescued Page) */}
        <div
          className={`rounded-2xl border p-6 flex flex-col justify-between transition-all duration-500 ${
            isRescued
              ? 'bg-zinc-900/60 border-crawler-lime/50 shadow-[0_0_20px_rgba(196,240,65,0.15)]'
              : 'bg-zinc-950/60 border-zinc-800/80'
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded bg-crawler-lime/10 border border-crawler-lime/30 text-crawler-lime text-xs font-mono font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                STRATEGIC INTEGRATION
              </span>
              <span className="font-mono text-xs text-crawler-lime font-bold">
                {isRescued ? '2 Inbound Links' : 'Ready to Connect'}
              </span>
            </div>

            <h3 className="text-lg font-bold text-zinc-100">
              The Rescued & Connected Asset
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              We insert contextual links from the Site Architecture Pillar and the Topic Clusters Hub. Googlebot now discovers the page in 2 hops, inheriting domain authority and topical context.
            </p>

            {/* Visual simulation of connected node */}
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between text-zinc-500">
                <span>CRAWLER PATHWAY:</span>
                <span className={isRescued ? 'text-crawler-lime font-bold' : 'text-zinc-500'}>
                  {isRescued ? 'VERIFIED (2 HOPS FROM ROOT)' : 'PENDING INJECTION'}
                </span>
              </div>
              <div className="p-3 rounded bg-zinc-900 text-zinc-200 text-center border border-zinc-800">
                Home → Site Architecture Pillar → <span className="text-crawler-lime font-bold">Rescued Checklist</span>
                <div className="text-[11px] text-crawler-cyan mt-1">
                  {isRescued ? '[200 OK: Inheriting Entity PageRank]' : '[Waiting for link approval]'}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-6 border-t border-zinc-800 flex items-center justify-between">
            <button
              onClick={() => setIsRescued(!isRescued)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-crawler-lime text-zinc-950 font-bold font-mono text-xs hover:bg-crawler-emerald transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isRescued ? 'RESET DEFECT' : 'INJECT CONTEXTUAL RESCUE LINK'}</span>
            </button>
            <span className="text-xs font-mono text-zinc-500">
              {isRescued ? 'Orphan Rescued!' : 'Click to simulate rescue'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
