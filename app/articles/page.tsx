import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import rawArticles from '@/data/articles.json';
import { ArrowRight, BookOpen, Layers, Network, Compass } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Topic Clusters & Content Architecture Directory | Inside Googlebot',
  description:
    'Comprehensive library of technical SEO guides covering site architecture, crawl equity, internal link distribution, topic hubs, and orphan recovery.',
  alternates: {
    canonical: '/articles',
  },
  openGraph: {
    title: 'Topic Clusters & Content Architecture Directory',
    description:
      'Explore the architectural blueprints and internal linking strategies powering modern enterprise search crawlability.',
    type: 'website',
  },
};

export default function ArticlesIndexPage() {
  // Group articles by cluster
  const clusters = rawArticles.reduce((acc, art) => {
    if (!acc[art.cluster]) {
      acc[art.cluster] = [];
    }
    acc[art.cluster].push(art);
    return acc;
  }, {} as Record<string, typeof rawArticles>);

  const pillarArticle = rawArticles.find((a) => a.type === 'pillar');

  // Breadcrumb schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://googlebot-crawling-journey.vercel.app',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Topic Clusters & Articles',
        item: 'https://googlebot-crawling-journey.vercel.app/articles',
      },
    ],
  };

  return (
    <main className="min-h-screen bg-background text-zinc-100 pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* JSON-LD Breadcrumbs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Breadcrumb visual navigation */}
      <nav aria-label="Breadcrumbs" className="mb-8 font-mono text-xs text-zinc-500">
        <ol className="flex items-center space-x-2">
          <li>
            <Link href="/" className="hover:text-crawler-lime transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-zinc-300 font-semibold" aria-current="page">
            Articles
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-14 border-b border-zinc-800/80 pb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-crawler-lime/10 border border-crawler-lime/30 text-crawler-lime font-mono text-xs mb-4">
          <Layers className="w-3.5 h-3.5" />
          <span>TOPICAL CLUSTER ARCHITECTURE</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-zinc-100 mb-4">
          The Internal Linking Knowledge Base
        </h1>
        <p className="text-zinc-400 max-w-3xl text-base md:text-lg leading-relaxed">
          Each article below demonstrates real-world technical SEO principles: rigorous semantic HTML,
          contextual anchor text relationships, hierarchical breadcrumb markup, and deliberate crawl equity distribution.
        </p>
      </header>

      {/* Featured Pillar Hub */}
      {pillarArticle && (
        <section aria-labelledby="featured-pillar-heading" className="mb-16">
          <h2 id="featured-pillar-heading" className="text-xs font-mono font-bold tracking-widest text-crawler-cyan uppercase mb-4 flex items-center gap-2">
            <Compass className="w-4 h-4" />
            Central Pillar Guide
          </h2>
          <div className="relative rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-crawler-cyan/30 p-6 md:p-8 hover:border-crawler-cyan/60 transition-all shadow-xl group">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="flex items-center gap-2 font-mono text-xs text-crawler-lime">
                  <span className="px-2 py-0.5 rounded bg-crawler-lime/10 border border-crawler-lime/20 uppercase font-semibold">
                    Core Pillar
                  </span>
                  <span>{pillarArticle.readTime}</span>
                  <span>·</span>
                  <span>By {pillarArticle.author}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-zinc-100 group-hover:text-crawler-lime transition-colors">
                  <Link href={`/articles/${pillarArticle.slug}`} className="hover:underline">
                    {pillarArticle.title}
                  </Link>
                </h3>
                <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                  {pillarArticle.excerpt}
                </p>
              </div>
              <Link
                href={`/articles/${pillarArticle.slug}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-crawler-lime text-zinc-950 font-bold hover:bg-crawler-emerald transition-all shrink-0 self-start md:self-center shadow-[0_0_15px_rgba(196,240,65,0.3)]"
              >
                <span>Read Pillar Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Topic Cluster Sections */}
      <div className="space-y-16">
        {Object.entries(clusters).map(([clusterName, clusterArticles]) => (
          <section key={clusterName} aria-labelledby={`cluster-${clusterName.toLowerCase().replace(/\s+/g, '-')}`}>
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-800">
              <h2
                id={`cluster-${clusterName.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-xl md:text-2xl font-bold text-zinc-100 flex items-center gap-3"
              >
                <Network className="w-5 h-5 text-crawler-lime" />
                <span>Cluster: {clusterName}</span>
              </h2>
              <span className="font-mono text-xs text-zinc-500">
                {clusterArticles.length} connected articles
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {clusterArticles.map((article) => (
                <article
                  key={article.id}
                  className="rounded-xl bg-surface border border-surface-border p-6 hover:border-zinc-700 hover:bg-surface-elevated transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                      <span className="uppercase text-crawler-cyan">{article.type}</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="text-lg font-bold text-zinc-200 group-hover:text-crawler-lime transition-colors">
                      <Link href={`/articles/${article.slug}`} className="hover:underline">
                        {article.title}
                      </Link>
                    </h3>

                    <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-zinc-800/60 flex items-center justify-between text-xs font-mono text-zinc-500">
                    <span>{article.outboundLinks.length} outbound links</span>
                    <Link
                      href={`/articles/${article.slug}`}
                      className="text-crawler-lime hover:text-zinc-100 flex items-center gap-1 font-semibold group-hover:translate-x-0.5 transition-all"
                    >
                      <span>Read</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
