import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import rawArticles from '@/data/articles.json';
import { ArrowLeft, Clock, User, Share2, Network, Tag, ArrowRight } from 'lucide-react';

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params for all articles
export async function generateStaticParams() {
  return rawArticles.map((art) => ({
    slug: art.slug,
  }));
}

// Dynamic metadata for each article
export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = rawArticles.find((a) => a.slug === slug);
  if (!article) return {};

  return {
    title: `${article.title} | Googlebot Crawling Architecture`,
    description: article.excerpt,
    alternates: {
      canonical: `/articles/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.publishedAt,
      authors: [article.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = rawArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  // Find linked articles (outbound)
  const outboundArticles = rawArticles.filter((a) => article.outboundLinks.includes(a.slug));

  // Find articles that link to this one (inbound)
  const inboundArticles = rawArticles.filter((a) => a.outboundLinks.includes(article.slug));

  // Find pillar of this cluster
  const clusterPillar = rawArticles.find((a) => a.cluster === article.cluster && a.type === 'pillar');

  // JSON-LD Article Schema
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: "Inside Google's Crawling Journey",
      logo: {
        '@type': 'ImageObject',
        url: 'https://googlebot-crawling-journey.vercel.app/og-image.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://googlebot-crawling-journey.vercel.app/articles/${article.slug}`,
    },
  };

  // JSON-LD Breadcrumbs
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
        name: 'Articles',
        item: 'https://googlebot-crawling-journey.vercel.app/articles',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: `https://googlebot-crawling-journey.vercel.app/articles/${article.slug}`,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-background text-zinc-100 pt-28 pb-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Breadcrumb visual navigation */}
      <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-zinc-500">
        <ol className="flex items-center space-x-2 flex-wrap">
          <li>
            <Link href="/" className="hover:text-crawler-lime transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/articles" className="hover:text-crawler-lime transition-colors">
              Articles
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-zinc-400 font-semibold truncate max-w-xs" aria-current="page">
            {article.title}
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-12 border-b border-zinc-800/80 pb-8 space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          <span className="px-2.5 py-1 rounded bg-crawler-lime/10 border border-crawler-lime/30 text-crawler-lime font-bold uppercase">
            {article.cluster}
          </span>
          <span className="px-2.5 py-1 rounded bg-zinc-800 text-zinc-400 uppercase">
            {article.type}
          </span>
          <span className="flex items-center gap-1 text-zinc-400">
            <Clock className="w-3.5 h-3.5" />
            {article.readTime}
          </span>
          <span className="flex items-center gap-1 text-zinc-400">
            <User className="w-3.5 h-3.5" />
            {article.author}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-zinc-100 leading-tight">
          {article.title}
        </h1>

        <p className="text-lg md:text-xl text-zinc-300 leading-relaxed font-normal pt-2">
          {article.excerpt}
        </p>
      </header>

      {/* Article Body + Technical SEO Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Main Body */}
        <article className="lg:col-span-8 space-y-8 text-zinc-300 text-base md:text-lg leading-relaxed">
          <section className="prose prose-invert max-w-none">
            <h2 className="text-2xl font-bold text-zinc-100 mb-4">
              1. Understanding Crawl Mechanics & Topology
            </h2>
            <p className="mb-6">{article.content}</p>

            <div className="p-5 my-8 rounded-xl bg-surface-elevated border border-surface-border">
              <h3 className="text-sm font-mono font-bold text-crawler-cyan uppercase mb-2">
                [TECHNICAL NOTE FOR CRAWLERS]
              </h3>
              <p className="text-sm text-zinc-400">
                This document is statically pre-rendered by Next.js. Hyperlinks contained within this section
                are direct standard HTML <code className="text-crawler-lime">&lt;a href=&quot;...&quot;&gt;</code> anchors,
                allowing search bots to parse link targets directly during initial HTTP response parsing without
                waiting for JavaScript execution.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-zinc-100 mb-4">
              2. Semantic Interconnection and Entity Anchor Text
            </h2>
            <p className="mb-6">
              When internal hyperlinks connect this article to related topics within the{' '}
              <span className="text-crawler-lime font-medium">{article.cluster}</span> cluster,
              Googlebot traverses the link graph and correlates shared entity definitions.
              Notice how descriptive contextual links guide the crawler:
            </p>

            {outboundArticles.length > 0 ? (
              <div className="space-y-4 my-6">
                {outboundArticles.map((linked) => (
                  <div
                    key={linked.slug}
                    className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-crawler-lime/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-mono text-zinc-500 uppercase">Contextual Anchor:</span>
                        <h4 className="text-base font-bold text-zinc-100 mt-0.5">
                          <Link
                            href={`/articles/${linked.slug}`}
                            className="text-crawler-lime hover:underline flex items-center gap-1.5"
                          >
                            <span>{linked.title}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </h4>
                        <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{linked.excerpt}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-crawler-orphan/10 border border-crawler-orphan/30 text-crawler-orphan text-sm font-mono">
                [ALERT] Currently this article has 0 registered outbound contextual links.
                Check the interactive simulator on the homepage to rescue or integrate it into the architecture.
              </div>
            )}
          </section>
        </article>

        {/* Technical SEO Telemetry Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-6 space-y-5 sticky top-28">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-crawler-lime uppercase">
              <Network className="w-4 h-4" />
              <span>Crawl Graph Telemetry</span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between py-1.5 border-b border-zinc-900">
                <span className="text-zinc-500">Document Type:</span>
                <span className="text-zinc-200 capitalize">{article.type}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-900">
                <span className="text-zinc-500">Inbound Link Count:</span>
                <span className={`font-bold ${inboundArticles.length === 0 ? 'text-crawler-orphan' : 'text-crawler-lime'}`}>
                  {inboundArticles.length} {inboundArticles.length === 0 && '(Orphan!)'}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-900">
                <span className="text-zinc-500">Outbound Link Count:</span>
                <span className="text-zinc-200 font-bold">{article.outboundLinks.length}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-900">
                <span className="text-zinc-500">Crawl Depth:</span>
                <span className="text-crawler-cyan font-bold">2 Hops from Root</span>
              </div>
            </div>

            {/* Inbound Referrers list */}
            <div>
              <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase mb-2">
                Inbound Referrers ({inboundArticles.length})
              </h4>
              {inboundArticles.length > 0 ? (
                <ul className="space-y-2 text-xs">
                  {inboundArticles.map((inb) => (
                    <li key={inb.slug}>
                      <Link
                        href={`/articles/${inb.slug}`}
                        className="text-zinc-300 hover:text-crawler-lime transition-colors block truncate"
                        title={inb.title}
                      >
                        ← {inb.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-zinc-500 italic">No inbound links detected.</p>
              )}
            </div>

            {/* Back to Home / Simulator */}
            <div className="pt-4 border-t border-zinc-900">
              <Link
                href="/#scenes"
                className="block w-full py-2.5 px-4 text-center rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 font-mono text-xs transition-colors"
              >
                Back to Simulator
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
