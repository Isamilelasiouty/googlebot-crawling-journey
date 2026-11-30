'use client';

import React from 'react';
import Link from 'next/link';
import { GraphNode, GraphEdge } from '@/lib/engine/internal-linking';
import { Network, AlertTriangle, ArrowRight } from 'lucide-react';

interface AccessibleGraphViewProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
  onSelectNode: (slug: string) => void;
  selectedSlug: string | null;
}

export const AccessibleGraphView: React.FC<AccessibleGraphViewProps> = ({
  nodes,
  edges,
  onSelectNode,
  selectedSlug,
}) => {
  return (
    <div
      className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-6 text-xs font-mono"
      role="region"
      aria-label="Accessible Tabular View of Internal Linking Graph"
    >
      <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
        <div className="flex items-center gap-2 text-crawler-cyan font-bold uppercase">
          <Network className="w-4 h-4" />
          <span>Screen-Reader Accessible Graph Table</span>
        </div>
        <span className="text-zinc-500">{nodes.length} registered documents</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-500 uppercase text-[11px]">
              <th className="py-2.5 px-3">Title & Slug</th>
              <th className="py-2.5 px-3">Cluster</th>
              <th className="py-2.5 px-3">Tier</th>
              <th className="py-2.5 px-3 text-center">Inbound</th>
              <th className="py-2.5 px-3 text-center">Outbound</th>
              <th className="py-2.5 px-3">Status</th>
              <th className="py-2.5 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-900 text-zinc-300">
            {nodes.map((node) => {
              const isSelected = selectedSlug === node.slug;
              return (
                <tr
                  key={node.id}
                  className={`transition-colors ${
                    isSelected ? 'bg-crawler-lime/10' : 'hover:bg-zinc-900/60'
                  }`}
                >
                  <td className="py-3 px-3">
                    <button
                      onClick={() => onSelectNode(node.slug)}
                      className="text-left font-bold text-zinc-100 hover:text-crawler-lime transition-colors block"
                    >
                      {node.title}
                    </button>
                    <span className="text-[10px] text-zinc-500 font-normal">/{node.slug}</span>
                  </td>
                  <td className="py-3 px-3 text-zinc-400">{node.cluster}</td>
                  <td className="py-3 px-3 uppercase text-crawler-cyan font-semibold">{node.type}</td>
                  <td className="py-3 px-3 text-center font-bold">
                    <span className={node.inboundCount === 0 ? 'text-crawler-orphan' : 'text-zinc-200'}>
                      {node.inboundCount}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center font-bold text-zinc-400">
                    {node.outboundCount}
                  </td>
                  <td className="py-3 px-3">
                    {node.isOrphan ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-crawler-orphan/15 text-crawler-orphan border border-crawler-orphan/30 text-[10px] font-bold">
                        <AlertTriangle className="w-3 h-3" />
                        ORPHAN
                      </span>
                    ) : node.isUnderlinked ? (
                      <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px]">
                        UNDERLINKED
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-crawler-emerald/10 text-crawler-emerald border border-crawler-emerald/30 text-[10px]">
                        HEALTHY
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <Link
                      href={`/articles/${node.slug}`}
                      className="inline-flex items-center gap-1 text-crawler-lime hover:underline font-bold"
                    >
                      <span>Read Page</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
