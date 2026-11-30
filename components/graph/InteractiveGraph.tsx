'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import rawArticles from '@/data/articles.json';
import { InternalLinkingEngine, GraphNode, GraphEdge } from '@/lib/engine/internal-linking';
import { AccessibleGraphView } from './AccessibleGraphView';
import {
  Network,
  Filter,
  AlertTriangle,
  Compass,
  ArrowRight,
  Eye,
  Sparkles,
  Layers,
  Table as TableIcon,
  Bot,
} from 'lucide-react';

export const InteractiveGraph: React.FC = () => {
  const engine = useMemo(() => new InternalLinkingEngine(rawArticles as any), []);
  const initialAnalysis = useMemo(() => engine.analyzeGraph(), [engine]);

  const [selectedSlug, setSelectedSlug] = useState<string>('modern-site-architecture-crawl-equity');
  const [filterCluster, setFilterCluster] = useState<string>('all');
  const [highlightOrphans, setHighlightOrphans] = useState<boolean>(false);
  const [isCrawlerActive, setIsCrawlerActive] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'graph' | 'table'>('graph');

  // Animation frame for simulated crawler traversal
  const [crawlerPosIndex, setCrawlerPosIndex] = useState<number>(0);

  const clusters = useMemo(() => {
    const list = Array.from(new Set(rawArticles.map((a) => a.cluster)));
    return ['all', ...list];
  }, []);

  const filteredNodes = useMemo(() => {
    return initialAnalysis.nodes.filter((node) => {
      if (highlightOrphans && !node.isOrphan) return false;
      if (filterCluster !== 'all' && node.cluster !== filterCluster) return false;
      return true;
    });
  }, [initialAnalysis.nodes, filterCluster, highlightOrphans]);

  const selectedArticle = useMemo(() => {
    return rawArticles.find((a) => a.slug === selectedSlug) || rawArticles[0];
  }, [selectedSlug]);

  const selectedNodeAnalysis = useMemo(() => {
    return initialAnalysis.nodes.find((n) => n.slug === selectedSlug);
  }, [initialAnalysis.nodes, selectedSlug]);

  // Recommendations for the selected node
  const recommendations = useMemo(() => {
    return engine.generateRecommendations(selectedSlug, { minRelevance: 0.15, maxRecommendations: 3 });
  }, [engine, selectedSlug]);

  // Crawler cycle path through filtered nodes
  useEffect(() => {
    if (!isCrawlerActive || filteredNodes.length === 0) return;
    const interval = setInterval(() => {
      setCrawlerPosIndex((prev) => (prev + 1) % filteredNodes.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [isCrawlerActive, filteredNodes.length]);

  const activeCrawledNode = filteredNodes[crawlerPosIndex] || filteredNodes[0];

  // SVG coordinate mapping for 2D layout
  const nodeCoordinates = useMemo(() => {
    const coords: Record<string, { x: number; y: number }> = {};
    const total = rawArticles.length;
    rawArticles.forEach((art, idx) => {
      if (art.type === 'pillar') {
        coords[art.slug] = { x: 50, y: 50 };
      } else {
        const angle = (idx / (total - 1)) * 2 * Math.PI;
        const radius = art.cluster === 'Site Architecture' ? 32 : 38;
        coords[art.slug] = {
          x: 50 + radius * Math.cos(angle),
          y: 50 + radius * Math.sin(angle),
        };
      }
    });
    return coords;
  }, []);

  return (
    <section
      id="interactive-graph"
      className="relative rounded-3xl bg-zinc-950/80 border border-zinc-800/80 p-6 md:p-10 shadow-2xl backdrop-blur-xl overflow-hidden"
      aria-labelledby="graph-lab-heading"
    >
      {/* Header */}
      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80 mb-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-crawler-cyan mb-1">
            <span className="w-2 h-2 rounded-full bg-crawler-cyan animate-ping" />
            <span>INTERACTIVE SEARCH INTELLIGENCE LAB</span>
          </div>
          <h2 id="graph-lab-heading" className="text-2xl md:text-3xl font-extrabold text-zinc-100 tracking-tight">
            The Living Website Content Graph
          </h2>
          <p className="text-zinc-400 text-sm mt-1">
            Click any document node to inspect incoming and outgoing crawl pathways, semantic cluster affinity, and live recommendations.
          </p>
        </div>

        {/* View mode toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode(viewMode === 'graph' ? 'table' : 'graph')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 hover:text-crawler-lime hover:border-crawler-lime text-xs font-mono transition-all"
            aria-label={`Switch to ${viewMode === 'graph' ? 'accessible table' : 'interactive canvas'} view`}
          >
            {viewMode === 'graph' ? <TableIcon className="w-4 h-4 text-crawler-cyan" /> : <Network className="w-4 h-4 text-crawler-lime" />}
            <span>{viewMode === 'graph' ? 'ACCESSIBLE TABLE VIEW' : 'INTERACTIVE GRAPH VIEW'}</span>
          </button>
        </div>
      </div>

      {/* Control Bar: Cluster Filter & Toggles */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-zinc-900 text-xs font-mono">
        {/* Cluster Filter Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-zinc-500 uppercase flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            Cluster:
          </span>
          {clusters.map((c) => (
            <button
              key={c}
              onClick={() => setFilterCluster(c)}
              className={`px-3 py-1.5 rounded-lg border transition-all ${
                filterCluster === c
                  ? 'bg-crawler-cyan/20 border-crawler-cyan text-crawler-cyan font-bold shadow-[0_0_8px_rgba(56,189,248,0.2)]'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {c.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Action Toggles */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setHighlightOrphans(!highlightOrphans)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all ${
              highlightOrphans
                ? 'bg-crawler-orphan/20 border-crawler-orphan text-crawler-orphan font-bold'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>HIGHLIGHT ORPHANS ({initialAnalysis.orphans.length})</span>
          </button>

          <button
            onClick={() => setIsCrawlerActive(!isCrawlerActive)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all ${
              isCrawlerActive
                ? 'bg-crawler-lime/20 border-crawler-lime text-crawler-lime font-bold'
                : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>{isCrawlerActive ? 'CRAWLER SIMULATOR ACTIVE' : 'PAUSE CRAWLER'}</span>
          </button>
        </div>
      </div>

      {/* Main View: Graph or Accessible Table */}
      {viewMode === 'table' ? (
        <AccessibleGraphView
          nodes={filteredNodes}
          edges={initialAnalysis.edges}
          onSelectNode={(slug) => {
            setSelectedSlug(slug);
            setViewMode('graph');
          }}
          selectedSlug={selectedSlug}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive SVG Network Canvas */}
          <div className="lg:col-span-7 relative aspect-[4/3] w-full rounded-2xl bg-zinc-900/60 border border-zinc-800/80 overflow-hidden flex items-center justify-center p-2">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <defs>
                <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#C4F041" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#C4F041" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Background Glow under Core Hub */}
              <circle cx="50" cy="50" r="28" fill="url(#hubGlow)" />

              {/* Edges */}
              {initialAnalysis.edges.map((edge) => {
                const sCoord = nodeCoordinates[edge.source];
                const tCoord = nodeCoordinates[edge.target];
                if (!sCoord || !tCoord) return null;

                const isConnectedToSelected =
                  edge.source === selectedSlug || edge.target === selectedSlug;

                return (
                  <line
                    key={edge.id}
                    x1={sCoord.x}
                    y1={sCoord.y}
                    x2={tCoord.x}
                    y2={tCoord.y}
                    stroke={isConnectedToSelected ? '#C4F041' : '#27272A'}
                    strokeWidth={isConnectedToSelected ? 1.2 : 0.6}
                    strokeOpacity={isConnectedToSelected ? 0.9 : 0.5}
                    strokeDasharray={isConnectedToSelected ? undefined : '1 1'}
                    className="transition-all duration-300"
                  />
                );
              })}

              {/* Crawler Traveling Beacon */}
              {isCrawlerActive && activeCrawledNode && nodeCoordinates[activeCrawledNode.slug] && (
                <circle
                  cx={nodeCoordinates[activeCrawledNode.slug].x}
                  cy={nodeCoordinates[activeCrawledNode.slug].y}
                  r="6"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="1.5"
                  className="animate-ping"
                />
              )}

              {/* Nodes */}
              {filteredNodes.map((node) => {
                const coord = nodeCoordinates[node.slug];
                if (!coord) return null;

                const isSelected = selectedSlug === node.slug;
                const isPillar = node.type === 'pillar';
                const isOrphan = node.isOrphan;

                let nodeColor = '#38BDF8';
                if (isPillar) nodeColor = '#C4F041';
                if (isOrphan) nodeColor = '#EF4444';

                return (
                  <g
                    key={node.slug}
                    onClick={() => setSelectedSlug(node.slug)}
                    className="cursor-pointer transition-transform duration-200 hover:scale-125"
                  >
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r={isPillar ? 5 : isSelected ? 4.5 : 3.5}
                      fill={nodeColor}
                      stroke={isSelected ? '#FFFFFF' : '#09090B'}
                      strokeWidth={isSelected ? 1.5 : 0.8}
                      className="transition-all"
                    />
                    <text
                      x={coord.x}
                      y={coord.y + (isPillar ? 8 : 6)}
                      fontSize={2.2}
                      fill={isSelected ? '#FFFFFF' : '#A1A1AA'}
                      fontWeight={isSelected ? 'bold' : 'normal'}
                      textAnchor="middle"
                      className="font-mono select-none"
                    >
                      {node.title.slice(0, 18)}...
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Bottom HUD hint */}
            <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-xl bg-zinc-950/80 border border-zinc-800 text-[11px] font-mono text-zinc-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-crawler-lime" />
              <span>Pillar Hub</span>
              <span className="w-2 h-2 rounded-full bg-crawler-cyan ml-2" />
              <span>Supporting</span>
              <span className="w-2 h-2 rounded-full bg-crawler-orphan ml-2" />
              <span>Orphan</span>
            </div>
          </div>

          {/* Right Inspector: Node Deep Dive & Algorithmic Suggestions */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <span className="text-crawler-lime font-bold uppercase flex items-center gap-1.5">
                  <Compass className="w-4 h-4" />
                  DOCUMENT TELEMETRY
                </span>
                <span className="px-2 py-0.5 rounded bg-zinc-950 text-zinc-400 border border-zinc-800 uppercase">
                  {selectedArticle.type}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-zinc-100 font-sans leading-tight">
                  {selectedArticle.title}
                </h3>
                <span className="text-zinc-500 font-mono text-[11px]">/{selectedArticle.slug}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                  <span className="text-zinc-500 text-[11px] block">Inbound Links:</span>
                  <span className={`text-base font-bold ${selectedNodeAnalysis?.isOrphan ? 'text-crawler-orphan' : 'text-crawler-lime'}`}>
                    {selectedNodeAnalysis?.inboundCount} {selectedNodeAnalysis?.isOrphan && '(Orphan)'}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800">
                  <span className="text-zinc-500 text-[11px] block">Outbound Links:</span>
                  <span className="text-base font-bold text-zinc-200">
                    {selectedArticle.outboundLinks.length}
                  </span>
                </div>
              </div>

              {/* Contextual Suggestions from Engine */}
              <div className="pt-3 border-t border-zinc-800 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-300 uppercase flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-crawler-lime" />
                    Top Recommended Inbound Sources
                  </span>
                </div>

                {recommendations.length > 0 ? (
                  <div className="space-y-2">
                    {recommendations.map((rec) => (
                      <div
                        key={rec.id}
                        className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] space-y-1"
                      >
                        <div className="flex items-center justify-between text-zinc-300">
                          <span className="font-bold text-crawler-cyan truncate max-w-[180px]">
                            {rec.sourceSlug}
                          </span>
                          <span className="text-crawler-lime font-mono">
                            {Math.round(rec.similarityScore * 100)}% Match
                          </span>
                        </div>
                        <div className="text-zinc-400">
                          Anchor: <span className="text-zinc-200 underline font-sans">&quot;{rec.anchorText}&quot;</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-zinc-500 italic text-xs">
                    Adequately connected document. No high-priority recommendations required.
                  </p>
                )}
              </div>

              <div className="pt-2">
                <Link
                  href={`/articles/${selectedArticle.slug}`}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-crawler-lime hover:text-zinc-950 text-zinc-200 font-bold font-sans text-xs transition-colors"
                >
                  <span>Open Full Article Page</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
