'use client';

import React, { useState, useEffect } from 'react';
import { useAudioNarration } from '@/components/narration/AudioProvider';
import { Play, RotateCcw, Network, CircleDot, Compass } from 'lucide-react';

interface ClusterNode {
  id: string;
  name: string;
  type: 'pillar' | 'supporting';
  cluster: string;
  x: number;
  y: number;
  connections: string[];
}

export const Scene3ContentRelationships: React.FC = () => {
  const { currentSceneId, isPlaying, currentTime, playScene, replayScene } = useAudioNarration();
  const [discoveredStage, setDiscoveredStage] = useState<number>(3); // 1, 2, or 3
  const [selectedNode, setSelectedNode] = useState<ClusterNode | null>(null);

  useEffect(() => {
    if (currentSceneId === 3 && isPlaying) {
      if (currentTime < 7) setDiscoveredStage(1);
      else if (currentTime < 14) setDiscoveredStage(2);
      else setDiscoveredStage(3);
    }
  }, [currentSceneId, isPlaying, currentTime]);

  const nodes: ClusterNode[] = [
    {
      id: 'pillar',
      name: 'Site Architecture Pillar',
      type: 'pillar',
      cluster: 'Architecture',
      x: 50,
      y: 50,
      connections: ['cluster-1', 'cluster-2', 'cluster-3'],
    },
    {
      id: 'cluster-1',
      name: 'Topic Clusters Hubs',
      type: 'supporting',
      cluster: 'Architecture',
      x: 25,
      y: 25,
      connections: ['pillar', 'sub-1'],
    },
    {
      id: 'cluster-2',
      name: 'Contextual Links',
      type: 'supporting',
      cluster: 'Linking',
      x: 75,
      y: 25,
      connections: ['pillar', 'sub-2'],
    },
    {
      id: 'cluster-3',
      name: 'Crawl Budget',
      type: 'supporting',
      cluster: 'Efficiency',
      x: 50,
      y: 80,
      connections: ['pillar'],
    },
    {
      id: 'sub-1',
      name: 'Semantic Entities',
      type: 'supporting',
      cluster: 'Architecture',
      x: 15,
      y: 60,
      connections: ['cluster-1'],
    },
    {
      id: 'sub-2',
      name: 'Anchor Text Signals',
      type: 'supporting',
      cluster: 'Linking',
      x: 85,
      y: 60,
      connections: ['cluster-2'],
    },
  ];

  return (
    <section
      id="scene-3"
      className="relative rounded-3xl bg-zinc-950/80 border border-zinc-800/80 p-6 md:p-10 shadow-2xl backdrop-blur-xl overflow-hidden"
      aria-labelledby="scene-3-heading"
    >
      {/* Header */}
      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80 mb-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-crawler-purple mb-1">
            <span className="w-2 h-2 rounded-full bg-crawler-purple animate-ping" />
            <span>SCENE 03 / 07 · SEMANTIC GRAPH TOPOLOGY</span>
          </div>
          <h2 id="scene-3-heading" className="text-2xl md:text-3xl font-extrabold text-zinc-100 tracking-tight">
            Content Relationships: The Living Topic Cluster Graph
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => playScene(3)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-crawler-lime text-zinc-950 font-bold font-mono text-xs hover:bg-crawler-emerald transition-all shadow-[0_0_12px_rgba(196,240,65,0.3)]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>PLAY SCENE 3</span>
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

      {/* Interactive Cluster Canvas & Node Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* SVG Network Graph Visualization */}
        <div className="lg:col-span-8 relative aspect-[16/10] w-full rounded-2xl bg-zinc-900/60 border border-zinc-800/80 overflow-hidden flex items-center justify-center p-4">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            {/* Background Grid Accent */}
            <defs>
              <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C4F041" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {/* Connecting Edges */}
            {discoveredStage >= 2 && (
              <>
                <line x1="50" y1="50" x2="25" y2="25" stroke="url(#edgeGrad)" strokeWidth="1" strokeDasharray="2 1" />
                <line x1="50" y1="50" x2="75" y2="25" stroke="url(#edgeGrad)" strokeWidth="1" strokeDasharray="2 1" />
                <line x1="50" y1="50" x2="50" y2="80" stroke="url(#edgeGrad)" strokeWidth="1" strokeDasharray="2 1" />
              </>
            )}

            {discoveredStage >= 3 && (
              <>
                <line x1="25" y1="25" x2="15" y2="60" stroke="#38BDF8" strokeWidth="0.8" strokeDasharray="1 1" />
                <line x1="75" y1="25" x2="85" y2="60" stroke="#38BDF8" strokeWidth="0.8" strokeDasharray="1 1" />
              </>
            )}

            {/* Render Nodes */}
            {nodes.map((node) => {
              const isPillar = node.type === 'pillar';
              const isSelected = selectedNode?.id === node.id;
              const isVisible =
                discoveredStage >= 3 ||
                (discoveredStage === 2 && ['pillar', 'cluster-1', 'cluster-2', 'cluster-3'].includes(node.id)) ||
                (discoveredStage === 1 && node.id === 'pillar');

              if (!isVisible) return null;

              return (
                <g
                  key={node.id}
                  className="cursor-pointer transition-transform duration-300 hover:scale-110"
                  onClick={() => setSelectedNode(node)}
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isPillar ? 6 : 4}
                    fill={isPillar ? '#C4F041' : '#38BDF8'}
                    stroke={isSelected ? '#FFFFFF' : '#18181B'}
                    strokeWidth={isSelected ? 1.5 : 1}
                    className="transition-all"
                  />
                  <text
                    x={node.x}
                    y={node.y + (isPillar ? 9 : 7)}
                    fontSize={2.5}
                    fill="#D4D4D8"
                    textAnchor="middle"
                    className="font-mono select-none"
                  >
                    {node.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Interactive Hint */}
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-zinc-950/80 border border-zinc-800 text-[11px] font-mono text-zinc-400">
            Click any node to inspect semantic relationships
          </div>
        </div>

        {/* Node Inspection Details */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-6 space-y-4 font-mono text-xs">
            <div className="flex items-center gap-2 text-crawler-lime font-bold uppercase pb-2 border-b border-zinc-900">
              <Network className="w-4 h-4" />
              <span>Node Inspector</span>
            </div>

            {selectedNode ? (
              <div className="space-y-3">
                <div>
                  <span className="text-zinc-500">Selected Document:</span>
                  <p className="text-sm font-bold text-zinc-100 mt-0.5">{selectedNode.name}</p>
                </div>
                <div>
                  <span className="text-zinc-500">Architecture Tier:</span>
                  <p className="text-crawler-cyan uppercase font-bold">{selectedNode.type}</p>
                </div>
                <div>
                  <span className="text-zinc-500">Topical Cluster:</span>
                  <p className="text-zinc-300">{selectedNode.cluster}</p>
                </div>
                <div>
                  <span className="text-zinc-500">Active Crawl Edges:</span>
                  <p className="text-crawler-lime font-bold">{selectedNode.connections.length} bidirectional connections</p>
                </div>
              </div>
            ) : (
              <p className="text-zinc-500 italic py-6 text-center">
                Select a node on the visual graph to inspect its crawl pathways and cluster classification.
              </p>
            )}

            <div className="pt-3 border-t border-zinc-900 text-[11px] text-zinc-500">
              Pillar hubs pass crawl equity downward, while supporting cluster nodes reinforce core topic breadth.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
