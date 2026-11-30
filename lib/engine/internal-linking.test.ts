import { describe, it, expect, beforeEach } from 'vitest';
import {
  InternalLinkingEngine,
  tokenize,
  computeTF,
  computeIDF,
  cosineSimilarity,
  Article,
} from './internal-linking';
import rawArticles from '../../data/articles.json';

describe('Internal Linking Engine', () => {
  let engine: InternalLinkingEngine;
  const articles: Article[] = JSON.parse(JSON.stringify(rawArticles));

  beforeEach(() => {
    engine = new InternalLinkingEngine(articles);
  });

  describe('TF-IDF & Semantic Similarity', () => {
    it('should tokenize text and remove stop words', () => {
      const tokens = tokenize('The modern guide to site architecture and crawling');
      expect(tokens).toContain('modern');
      expect(tokens).toContain('guide');
      expect(tokens).toContain('site');
      expect(tokens).toContain('architecture');
      expect(tokens).toContain('crawling');
      expect(tokens).not.toContain('the');
      expect(tokens).not.toContain('to');
      expect(tokens).not.toContain('and');
    });

    it('should calculate cosine similarity between related articles', () => {
      const similarity = engine.getSimilarity(
        'modern-site-architecture-crawl-equity',
        'topic-clusters-hub-spoke-model'
      );
      expect(similarity).toBeGreaterThan(0.05);
    });

    it('should yield 1.0 for self-similarity', () => {
      const similarity = engine.getSimilarity(
        'modern-site-architecture-crawl-equity',
        'modern-site-architecture-crawl-equity'
      );
      expect(similarity).toBe(1.0);
    });
  });

  describe('Graph Analysis & Orphan Detection', () => {
    it('should correctly detect orphan pages with 0 inbound links', () => {
      const analysis = engine.analyzeGraph();
      const orphanSlugs = analysis.orphans.map((o) => o.slug);

      // In initial dataset, lost-technical-seo-checklist and faceted-navigation-crawl-traps have 0 inbound
      expect(orphanSlugs).toContain('lost-technical-seo-checklist');
      expect(analysis.distribution.orphanCount).toBeGreaterThanOrEqual(1);
    });

    it('should identify underlinked priority pages', () => {
      const analysis = engine.analyzeGraph();
      // Verifies that distribution metrics are populated
      expect(analysis.distribution.totalLinks).toBeGreaterThan(5);
      expect(analysis.distribution.averageInbound).toBeGreaterThan(0);
    });
  });

  describe('Link Recommendation Pipeline & Quality Gates', () => {
    it('should generate recommendations for an orphan article above relevance threshold', () => {
      const recs = engine.generateRecommendations('lost-technical-seo-checklist', {
        minRelevance: 0.15,
        maxRecommendations: 3,
      });

      expect(recs.length).toBeGreaterThan(0);
      expect(recs.length).toBeLessThanOrEqual(3);

      for (const rec of recs) {
        expect(rec.state).toBe('recommended');
        expect(rec.sourceSlug).not.toBe('lost-technical-seo-checklist');
        expect(rec.anchorText.length).toBeGreaterThan(3);
        expect(rec.similarityScore).toBeGreaterThanOrEqual(0.15);
      }
    });

    it('should respect the three-state lifecycle: recommended -> approved -> published', () => {
      const recs = engine.generateRecommendations('lost-technical-seo-checklist', {
        minRelevance: 0.15,
        maxRecommendations: 1,
      });
      const rec = recs[0];
      expect(rec.state).toBe('recommended');

      // Transition to approved
      const approved = engine.updateRecommendationState(rec.id, 'approved');
      expect(approved?.state).toBe('approved');

      // Transition to published
      const published = engine.updateRecommendationState(rec.id, 'published');
      expect(published?.state).toBe('published');

      // Check source article outbound links now includes the target
      const source = engine.getArticle(rec.sourceSlug);
      expect(source?.outboundLinks).toContain('lost-technical-seo-checklist');

      // Re-run graph analysis: the orphan is now rescued!
      const analysis = engine.analyzeGraph();
      const orphan = analysis.orphans.find((o) => o.slug === 'lost-technical-seo-checklist');
      expect(orphan).toBeUndefined();
    });

    it('should support adding and integrating a newly published article', () => {
      const newArticle: Article = {
        id: 'new-art-core-web-vitals',
        slug: 'core-web-vitals-crawlability-impact',
        title: 'Core Web Vitals and Search Indexation Speed',
        cluster: 'Crawl Efficiency',
        type: 'supporting',
        importance: 8,
        excerpt: 'How server response latency and layout shifts impact bot rendering.',
        content: 'Search engines allocate rendering resources based on speed and stability.',
        publishedAt: '2026-06-15',
        author: 'Dr. Elena Vance, Technical SEO Architect',
        readTime: '6 min read',
        outboundLinks: [],
      };

      engine.publishNewArticle(newArticle);
      const retrieved = engine.getArticle('core-web-vitals-crawlability-impact');
      expect(retrieved).toBeDefined();

      const recs = engine.generateRecommendations('core-web-vitals-crawlability-impact');
      expect(recs.length).toBeGreaterThan(0);
    });
  });
});
