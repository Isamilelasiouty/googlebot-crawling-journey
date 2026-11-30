import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import { AudioProvider } from '@/components/narration/AudioProvider';
import { NarrationDock } from '@/components/narration/NarrationDock';
import { Bot, Network, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  metadataBase: new URL('https://googlebot-crawling-journey.vercel.app'),
  title: "Inside Google's Crawling Journey: How Search Engines Discover, Crawl, and Connect Websites",
  description:
    'An original, cinematic interactive website and simulation exploring Googlebot discovery, internal link distribution, topic clusters, orphan page rescue, and crawl equity.',
  keywords: [
    'Technical SEO',
    'Googlebot Crawling',
    'Internal Linking',
    'Site Architecture',
    'Topic Clusters',
    'Orphan Pages',
    'PageRank Flow',
    'Crawl Budget',
  ],
  authors: [{ name: 'Antigravity Autonomous Engineering Team' }],
  creator: 'Antigravity',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://googlebot-crawling-journey.vercel.app',
    title: "Inside Google's Crawling Journey: Interactive Technical SEO Experience",
    description:
      'Learn advanced internal linking and site architecture through an interactive Googlebot simulation with real-time narration and crawl graph physics.',
    siteName: "Inside Google's Crawling Journey",
  },
  twitter: {
    card: 'summary_large_image',
    title: "Inside Google's Crawling Journey",
    description: 'Cinematic interactive Googlebot crawl simulation & advanced technical SEO masterclass.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // WebSite schema
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: "Inside Google's Crawling Journey",
    url: 'https://googlebot-crawling-journey.vercel.app',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://googlebot-crawling-journey.vercel.app/articles?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="min-h-screen bg-background text-zinc-100 flex flex-col font-sans antialiased selection:bg-crawler-lime selection:text-zinc-950">
        {/* Skip Link for Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-crawler-lime text-zinc-950 font-bold rounded-lg shadow-lg"
        >
          Skip to main content
        </a>

        <AudioProvider>
          {/* Main Global Header */}
          <header className="fixed top-0 left-0 right-0 z-40 bg-zinc-950/85 backdrop-blur-md border-b border-zinc-800/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
              {/* Brand Logo */}
              <Link
                href="/"
                className="flex items-center gap-2 text-zinc-100 hover:text-crawler-lime transition-colors group shrink min-w-0"
                aria-label="Inside Google's Crawling Journey - Home"
              >
                <div className="w-8 h-8 rounded-lg bg-crawler-lime/10 border border-crawler-lime/40 flex items-center justify-center text-crawler-lime group-hover:scale-105 transition-transform shadow-[0_0_12px_rgba(196,240,65,0.25)] shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-bold text-xs sm:text-sm tracking-tight leading-none text-zinc-100 group-hover:text-crawler-lime transition-colors truncate">
                    GOOGLEBOT<span className="text-crawler-lime">.</span>JOURNEY
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-mono text-zinc-500 uppercase tracking-wider truncate">
                    Technical SEO
                  </span>
                </div>
              </Link>

              {/* Navigation Links (Desktop) */}
              <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-5 text-xs font-mono">
                <Link
                  href="/#scenes"
                  className="text-zinc-400 hover:text-crawler-lime transition-colors whitespace-nowrap"
                >
                  01. THE 7 SCENES
                </Link>
                <Link
                  href="/#interactive-graph"
                  className="text-zinc-400 hover:text-crawler-lime transition-colors whitespace-nowrap"
                >
                  02. GRAPH LAB
                </Link>
                <Link
                  href="/#orphan-problem"
                  className="text-zinc-400 hover:text-crawler-lime transition-colors whitespace-nowrap"
                >
                  03. ORPHAN RESCUE
                </Link>
                <Link
                  href="/#publishing-workflow"
                  className="text-zinc-400 hover:text-crawler-lime transition-colors whitespace-nowrap"
                >
                  04. PUBLISHING WORKFLOW
                </Link>
                <Link
                  href="/articles"
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-zinc-100 hover:border-crawler-lime transition-all whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5 text-crawler-lime" />
                  <span>KNOWLEDGE BASE</span>
                </Link>
              </nav>

              {/* Action Button */}
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href="/#scenes"
                  className="px-3 py-1.5 rounded-lg bg-crawler-lime hover:bg-crawler-emerald text-zinc-950 font-bold text-[11px] sm:text-xs tracking-wider transition-all shadow-[0_0_12px_rgba(196,240,65,0.3)] whitespace-nowrap"
                >
                  START SIMULATION
                </Link>
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <div id="main-content" className="flex-1">
            {children}
          </div>

          {/* Narration Dock (pinned audio HUD) */}
          <NarrationDock />

          {/* Footer */}
          <footer className="border-t border-zinc-900 bg-zinc-950 text-zinc-500 text-xs py-12 px-4 sm:px-6 lg:px-8 mt-24 mb-20 md:mb-16">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-zinc-300 font-bold text-sm">
                  <Bot className="w-4 h-4 text-crawler-lime" />
                  <span>Inside Google&apos;s Crawling Journey</span>
                </div>
                <p className="text-zinc-500 leading-relaxed text-xs">
                  An educational simulation engineered to demystify search engine discovery,
                  internal PageRank distribution, and topic cluster architecture.
                </p>
                <div className="pt-1">
                  <span className="inline-block px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 font-mono text-[10px] text-zinc-400">
                    EDUCATIONAL SIMULATION
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-zinc-400 font-bold uppercase mb-3 text-xs">
                  Experience Scenes
                </h4>
                <ul className="space-y-1.5 font-mono text-xs">
                  <li><Link href="/#scene-1" className="hover:text-crawler-lime transition-colors">S01: Googlebot Enters</Link></li>
                  <li><Link href="/#scene-2" className="hover:text-crawler-lime transition-colors">S02: Discovering Links</Link></li>
                  <li><Link href="/#scene-3" className="hover:text-crawler-lime transition-colors">S03: Content Relationships</Link></li>
                  <li><Link href="/#scene-4" className="hover:text-crawler-lime transition-colors">S04: The Orphan Problem</Link></li>
                  <li><Link href="/#scene-5" className="hover:text-crawler-lime transition-colors">S05: Publishing Workflow</Link></li>
                  <li><Link href="/#scene-6" className="hover:text-crawler-lime transition-colors">S06: Macro Architecture</Link></li>
                  <li><Link href="/#scene-7" className="hover:text-crawler-lime transition-colors">S07: Final Strategy</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-zinc-400 font-bold uppercase mb-3 text-xs">
                  Indexable Content
                </h4>
                <ul className="space-y-1.5 font-mono text-xs">
                  <li><Link href="/articles" className="hover:text-crawler-lime transition-colors">All Topic Clusters</Link></li>
                  <li><Link href="/articles/modern-site-architecture-crawl-equity" className="hover:text-crawler-lime transition-colors">Pillar: Site Architecture</Link></li>
                  <li><Link href="/articles/rescuing-orphan-pages-enterprise" className="hover:text-crawler-lime transition-colors">Rescuing Orphan Pages</Link></li>
                  <li><Link href="/sitemap.xml" className="hover:text-crawler-lime transition-colors">XML Sitemap</Link></li>
                  <li><Link href="/robots.txt" className="hover:text-crawler-lime transition-colors">Robots.txt</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-zinc-400 font-bold uppercase mb-3 text-xs">
                  Disclaimer & Standards
                </h4>
                <p className="text-zinc-500 text-xs leading-relaxed mb-3">
                  This project is an educational simulation, not Google&apos;s live proprietary crawler. Real-world SEO analysis requires dedicated crawlers, CMS data, and server access.
                </p>
                <p className="text-[11px] text-zinc-600">
                  © 2026 Antigravity Engineering. No guaranteed rankings or indexing speeds are implied.
                </p>
              </div>
            </div>
          </footer>
        </AudioProvider>
      </body>
    </html>
  );
}
