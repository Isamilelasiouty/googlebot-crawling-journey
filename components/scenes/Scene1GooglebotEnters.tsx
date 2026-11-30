'use client';

import React, { useState, useEffect } from 'react';
import { GooglebotCrawler } from '@/components/crawler/GooglebotCrawler';
import { useAudioNarration } from '@/components/narration/AudioProvider';
import { Play, RotateCcw, ArrowRight, CheckCircle2, ShieldCheck, Terminal } from 'lucide-react';

export const Scene1GooglebotEnters: React.FC = () => {
  const { currentSceneId, isPlaying, currentTime, playScene, replayScene } = useAudioNarration();
  const [crawlStep, setCrawlStep] = useState<number>(0);

  // Sync animation step to audio time if scene 1 is active
  useEffect(() => {
    if (currentSceneId === 1 && isPlaying) {
      if (currentTime < 5) setCrawlStep(1); // seed fetch
      else if (currentTime < 11) setCrawlStep(2); // parsing HTML
      else setCrawlStep(3); // frontier queue ready
    }
  }, [currentSceneId, isPlaying, currentTime]);

  const frontierUrls = [
    { url: '/articles/modern-site-architecture-crawl-equity', type: 'Pillar Hub', status: 'Queued' },
    { url: '/articles/contextual-vs-navigation-links', type: 'Contextual', status: 'Queued' },
    { url: '/articles/topic-clusters-hub-spoke-model', type: 'Topic Cluster', status: 'Queued' },
    { url: '/articles/rescuing-orphan-pages-enterprise', type: 'Diagnostic', status: 'Queued' },
  ];

  return (
    <section
      id="scene-1"
      className="relative rounded-3xl bg-zinc-950/80 border border-zinc-800/80 p-6 md:p-10 shadow-2xl backdrop-blur-xl overflow-hidden"
      aria-labelledby="scene-1-heading"
    >
      {/* Background Matrix/Gridlines */}
      <div className="absolute inset-0 bg-[radial-gradient(#1f293d_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none" />

      {/* Top Header / Status Bar */}
      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80 mb-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-crawler-cyan mb-1">
            <span className="w-2 h-2 rounded-full bg-crawler-cyan animate-ping" />
            <span>SCENE 01 / 07 · INITIAL DISCOVERY CYCLE</span>
          </div>
          <h2 id="scene-1-heading" className="text-2xl md:text-3xl font-extrabold text-zinc-100 tracking-tight">
            Googlebot Enters: The Seed Fetch & Link Extraction
          </h2>
        </div>

        {/* Scene Replay Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => playScene(1)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-crawler-lime text-zinc-950 font-bold font-mono text-xs hover:bg-crawler-emerald transition-all shadow-[0_0_12px_rgba(196,240,65,0.3)]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>PLAY SCENE 1</span>
          </button>
          <button
            onClick={() => {
              setCrawlStep(1);
              replayScene();
            }}
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition-colors"
            title="Replay from start"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[380px]">
        {/* Left: Crawler Telemetry & Animation Arena */}
        <div className="lg:col-span-7 relative flex flex-col items-center justify-center p-8 rounded-2xl bg-gradient-to-b from-zinc-900/50 to-zinc-950/80 border border-zinc-800/60 overflow-hidden">
          {/* Animated Googlebot Drone */}
          <div className="relative flex flex-col items-center space-y-4">
            <GooglebotCrawler
              size={88}
              status={crawlStep === 1 ? 'fetching' : crawlStep === 2 ? 'parsing' : 'extracting'}
            />

            <div className="text-center font-mono text-xs">
              <span className="text-zinc-500 uppercase">Agent Identifier:</span>{' '}
              <span className="text-crawler-cyan font-bold">Googlebot/2.1 (+http://www.google.com/bot.html)</span>
            </div>
          </div>

          {/* Stepped Crawl Progression Pathway */}
          <div className="w-full mt-8 grid grid-cols-3 gap-2 text-center text-xs font-mono">
            <div
              className={`p-3 rounded-xl border transition-all ${
                crawlStep >= 1
                  ? 'bg-crawler-cyan/10 border-crawler-cyan text-crawler-cyan font-bold shadow-[0_0_10px_rgba(56,189,248,0.2)]'
                  : 'bg-zinc-900/50 border-zinc-800 text-zinc-500'
              }`}
            >
              1. HTTP 200 GET
            </div>
            <div
              className={`p-3 rounded-xl border transition-all ${
                crawlStep >= 2
                  ? 'bg-crawler-purple/10 border-crawler-purple text-crawler-purple font-bold shadow-[0_0_10px_rgba(168,85,247,0.2)]'
                  : 'bg-zinc-900/50 border-zinc-800 text-zinc-500'
              }`}
            >
              2. HTML DOM PARSE
            </div>
            <div
              className={`p-3 rounded-xl border transition-all ${
                crawlStep >= 3
                  ? 'bg-crawler-lime/10 border-crawler-lime text-crawler-lime font-bold shadow-[0_0_10px_rgba(196,240,65,0.2)]'
                  : 'bg-zinc-900/50 border-zinc-800 text-zinc-500'
              }`}
            >
              3. FRONTIER QUEUE
            </div>
          </div>
        </div>

        {/* Right: Real-time HTTP Console & Discovered Link Frontier */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-5 font-mono text-xs space-y-3">
            <div className="flex items-center justify-between text-zinc-500 pb-2 border-b border-zinc-900">
              <span className="flex items-center gap-1.5 text-zinc-400 font-bold">
                <Terminal className="w-3.5 h-3.5 text-crawler-lime" />
                CRAWL LOG MONITOR
              </span>
              <span>PORT: 443 / TLS 1.3</span>
            </div>

            <div className="space-y-1.5 text-zinc-400">
              <p className="text-zinc-500">&gt; GET / HTTP/2</p>
              <p className="text-crawler-emerald">&gt; 200 OK (Content-Type: text/html)</p>
              <p className="text-zinc-400">&gt; Parsing &lt;a href&gt; tags from raw response stream...</p>
              <p className="text-crawler-lime font-bold">&gt; Found 4 primary internal navigation pathways</p>
            </div>
          </div>

          {/* Discovered URL Frontier Queue */}
          <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-5 space-y-3">
            <h4 className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-wider">
              Discovered Seed Frontier ({frontierUrls.length})
            </h4>
            <div className="space-y-2">
              {frontierUrls.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-950 border border-zinc-800/80 text-xs font-mono"
                >
                  <div className="truncate max-w-[200px] text-zinc-300">
                    {item.url}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-crawler-cyan px-2 py-0.5 rounded bg-crawler-cyan/10">
                      {item.type}
                    </span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-crawler-lime" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
