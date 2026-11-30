'use client';

import React, { useState, useEffect } from 'react';
import { useAudioNarration } from '@/components/narration/AudioProvider';
import {
  Play,
  RotateCcw,
  Sparkles,
  Check,
  CheckCircle2,
  AlertCircle,
  FileText,
  ArrowRight,
  Layers,
  Send,
  UserCheck,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export type PublishingStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export const Scene5PublishArticle: React.FC = () => {
  const { currentSceneId, isPlaying, currentTime, playScene, replayScene } = useAudioNarration();

  // 8 progressive stages
  const [activeStep, setActiveStep] = useState<PublishingStep>(1);

  // Link state machine: 'recommended' | 'approved' | 'published'
  const [linkState, setLinkState] = useState<'recommended' | 'approved' | 'published'>('recommended');

  useEffect(() => {
    if (currentSceneId === 5 && isPlaying) {
      if (currentTime < 5) setActiveStep(1);
      else if (currentTime < 9) setActiveStep(2);
      else if (currentTime < 13) setActiveStep(3);
      else if (currentTime < 17) {
        setActiveStep(4);
        setLinkState('recommended');
      } else if (currentTime < 21) {
        setActiveStep(5);
        setLinkState('approved');
      } else if (currentTime < 24) {
        setActiveStep(6);
        setLinkState('approved');
      } else if (currentTime < 26) {
        setActiveStep(7);
        setLinkState('published');
      } else {
        setActiveStep(8);
        setLinkState('published');
      }
    }
  }, [currentSceneId, isPlaying, currentTime]);

  const handleApprove = () => {
    setLinkState('approved');
    setActiveStep(5);
  };

  const handlePublish = () => {
    setLinkState('published');
    setActiveStep(8);
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
      });
    } catch {}
  };

  const stepsList = [
    { num: 1, label: 'Added to Ecosystem', desc: 'New article draft on Faceted Navigation indexed into content repository.' },
    { num: 2, label: 'Semantic Matching', desc: 'TF-IDF vectors match crawl efficiency and site architecture clusters.' },
    { num: 3, label: 'Identify Insertion Spots', desc: 'Scans older authoritative articles for relevant paragraph passages.' },
    { num: 4, label: 'Anchor Recommendation', desc: 'Recommends descriptive contextual anchor: "faceted navigation crawl traps".' },
    { num: 5, label: 'Editorial Approval Gate', desc: 'Human SEO editor reviews relevance score (0.84) and approves link insertion.' },
    { num: 6, label: 'Pillar Hub Connected', desc: 'Bidirectional edge mapped between Core Pillar and new subtopic.' },
    { num: 7, label: 'Graph Topology Updated', desc: 'Inbound degree increments; node leaves isolated perimeter.' },
    { num: 8, label: 'Joined Active Architecture', desc: 'Googlebot traverses to new URL on immediate subsequent crawl pass.' },
  ];

  return (
    <section
      id="scene-5"
      className="relative rounded-3xl bg-zinc-950/80 border border-zinc-800/80 p-6 md:p-10 shadow-2xl backdrop-blur-xl overflow-hidden"
      aria-labelledby="scene-5-heading"
    >
      {/* Header */}
      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80 mb-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-crawler-lime mb-1">
            <span className="w-2 h-2 rounded-full bg-crawler-lime animate-ping" />
            <span>SCENE 05 / 07 · THE 8-STAGE PUBLISHING WORKFLOW (CRITICAL)</span>
          </div>
          <h2 id="scene-5-heading" className="text-2xl md:text-3xl font-extrabold text-zinc-100 tracking-tight">
            Publishing a New Article: Automated Suggestion to Published Architecture
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => playScene(5)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-crawler-lime text-zinc-950 font-bold font-mono text-xs hover:bg-crawler-emerald transition-all shadow-[0_0_12px_rgba(196,240,65,0.3)]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>PLAY SCENE 5</span>
          </button>
          <button
            onClick={() => {
              setActiveStep(1);
              setLinkState('recommended');
              replayScene();
            }}
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition-colors"
            title="Replay from start"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3-State Lifecycle Indicator (Recommended -> Approved -> Published) */}
      <div className="mb-8 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-xs text-zinc-400 font-bold uppercase">
          Link Approval Lifecycle:
        </span>
        <div className="flex items-center gap-3 font-mono text-xs">
          <div
            className={`px-3 py-1.5 rounded-lg border transition-all ${
              linkState === 'recommended'
                ? 'bg-crawler-cyan/20 border-crawler-cyan text-crawler-cyan font-bold shadow-[0_0_10px_rgba(56,189,248,0.3)]'
                : 'bg-zinc-950 text-zinc-500 border-zinc-800'
            }`}
          >
            1. Automated Recommendation
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-zinc-600" />
          <div
            className={`px-3 py-1.5 rounded-lg border transition-all ${
              linkState === 'approved'
                ? 'bg-crawler-amber/20 border-crawler-amber text-crawler-amber font-bold shadow-[0_0_10px_rgba(245,158,11,0.3)]'
                : 'bg-zinc-950 text-zinc-500 border-zinc-800'
            }`}
          >
            2. Human Editorial Approval
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-zinc-600" />
          <div
            className={`px-3 py-1.5 rounded-lg border transition-all ${
              linkState === 'published'
                ? 'bg-crawler-lime/20 border-crawler-lime text-crawler-lime font-bold shadow-[0_0_10px_rgba(196,240,65,0.3)]'
                : 'bg-zinc-950 text-zinc-500 border-zinc-800'
            }`}
          >
            3. Published Link
          </div>
        </div>
      </div>

      {/* Main Grid: Steps & Simulation Board */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: 8 Interactive Stages Stepper */}
        <div className="lg:col-span-5 space-y-2">
          <h3 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider mb-3">
            Workflow Stages (Click to preview)
          </h3>
          {stepsList.map((st) => (
            <button
              key={st.num}
              onClick={() => setActiveStep(st.num as PublishingStep)}
              className={`w-full p-3 rounded-xl border text-left transition-all flex items-start gap-3 ${
                activeStep === st.num
                  ? 'bg-zinc-900 border-crawler-lime shadow-[0_0_12px_rgba(196,240,65,0.15)]'
                  : activeStep > st.num
                  ? 'bg-zinc-950/40 border-zinc-800/60 text-zinc-400'
                  : 'bg-zinc-950/20 border-zinc-900 text-zinc-600'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5 ${
                  activeStep === st.num
                    ? 'bg-crawler-lime text-zinc-950'
                    : activeStep > st.num
                    ? 'bg-zinc-800 text-crawler-lime'
                    : 'bg-zinc-900 text-zinc-600'
                }`}
              >
                {activeStep > st.num ? <Check className="w-3.5 h-3.5" /> : st.num}
              </div>
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-zinc-200">{st.label}</div>
                <div className="text-[11px] text-zinc-400 leading-snug">{st.desc}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Right: Live Editorial Workbench */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <span className="flex items-center gap-2 text-xs font-mono font-bold text-crawler-lime">
                <FileText className="w-4 h-4" />
                NEW TARGET DOCUMENT:
              </span>
              <span className="font-mono text-xs text-crawler-cyan">
                /faceted-navigation-crawl-traps
              </span>
            </div>

            {/* Context paragraph simulation */}
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3 font-sans text-sm leading-relaxed text-zinc-300">
              <p className="text-xs font-mono text-zinc-500 uppercase">
                Source Document: Modern Guide to Site Architecture (Pillar)
              </p>
              <p className="p-3 rounded-lg bg-zinc-900/80 border border-zinc-800/80 italic text-zinc-300">
                &ldquo;...When designing ecommerce filters, unconstrained query combinations can generate millions of dead-end URLs. Implementing disciplined canonical rules and contextual internal links prevents{' '}
                <span
                  className={`font-semibold underline decoration-2 transition-all ${
                    linkState === 'published'
                      ? 'text-crawler-lime decoration-crawler-lime font-bold'
                      : linkState === 'approved'
                      ? 'text-crawler-amber decoration-crawler-amber'
                      : 'text-crawler-cyan decoration-crawler-cyan'
                  }`}
                >
                  faceted navigation crawl traps
                </span>{' '}
                from draining crawl budget.&rdquo;
              </p>
            </div>

            {/* Quality Gates & Recommendation Details */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                <span className="text-zinc-500 block">TF-IDF Similarity:</span>
                <span className="text-crawler-lime font-bold text-sm">0.84 (High Relevance)</span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                <span className="text-zinc-500 block">Quality Rules Check:</span>
                <span className="text-crawler-emerald font-bold text-sm">Pass (No Overlinking)</span>
              </div>
            </div>

            {/* Action Bar for Approval & Publishing */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-zinc-800">
              <div className="text-xs font-mono text-zinc-400">
                State: <strong className="text-zinc-100 uppercase">{linkState}</strong>
              </div>

              <div className="flex items-center gap-2">
                {linkState === 'recommended' && (
                  <button
                    onClick={handleApprove}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-crawler-amber text-zinc-950 font-bold font-mono text-xs hover:bg-amber-400 transition-colors shadow-md"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>APPROVE EDITORIAL LINK</span>
                  </button>
                )}

                {linkState === 'approved' && (
                  <button
                    onClick={handlePublish}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-crawler-lime text-zinc-950 font-bold font-mono text-xs hover:bg-crawler-emerald transition-colors shadow-md shadow-crawler-lime/20"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>PUBLISH & INTEGRATE LINK</span>
                  </button>
                )}

                {linkState === 'published' && (
                  <span className="flex items-center gap-1.5 text-crawler-lime font-mono text-xs font-bold px-3 py-1.5 rounded-lg bg-crawler-lime/10 border border-crawler-lime/30">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>LIVE IN CRAWL ARCHITECTURE</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
