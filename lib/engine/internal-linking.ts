/**
 * Internal Linking Engine
 * Pure TypeScript implementation for computing graph connectivity,
 * semantic relatedness via TF-IDF, orphan page detection, and intelligent
 * link recommendation pipelines with 3 distinct lifecycle states.
 */

export type LinkState = 'recommended' | 'approved' | 'published';

export interface Article {
  id: string;
  slug: string;
  title: string;
  cluster: string;
  type: 'pillar' | 'supporting';
  importance: number; // 1 - 10
  excerpt: string;
  content: string;
  publishedAt: string;
  author: string;
  readTime: string;
  outboundLinks: string[]; // target slugs
}

export interface LinkRecommendation {
  id: string;
  sourceSlug: string;
  targetSlug: string;
  anchorText: string;
  contextSentence: string;
  similarityScore: number;
  state: LinkState;
  reason: string;
}

export interface GraphNode {
  id: string;
  slug: string;
  title: string;
  cluster: string;
  type: 'pillar' | 'supporting';
  importance: number;
  inboundCount: number;
  outboundCount: number;
  isOrphan: boolean;
  isUnderlinked: boolean;
}

export interface GraphEdge {
  id: string;
  source: string; // slug
  target: string; // slug
  weight: number;
  state: LinkState;
  anchorText?: string;
}

export interface LinkDistribution {
  totalLinks: number;
  averageInbound: number;
  maxInbound: number;
  minInbound: number;
  orphanCount: number;
  underlinkedCount: number;
}

export interface EngineAnalysisResult {
  nodes: GraphNode[];
  edges: GraphEdge[];
  orphans: GraphNode[];
  underlinkedPages: GraphNode[];
  brokenLinks: { sourceSlug: string; targetSlug: string }[];
  distribution: LinkDistribution;
}

// Stop words for TF-IDF
const STOP_WORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'aren',
  'as', 'at', 'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by',
  'can', 'could', 'did', 'do', 'does', 'doing', 'down', 'during', 'each', 'few', 'for', 'from',
  'further', 'had', 'has', 'have', 'having', 'he', 'her', 'here', 'hers', 'herself', 'him', 'himself',
  'his', 'how', 'i', 'if', 'in', 'into', 'is', 'isn', 'it', 'its', 'itself', 'just', 'me', 'more',
  'most', 'my', 'myself', 'no', 'nor', 'not', 'now', 'of', 'off', 'on', 'once', 'only', 'or', 'other',
  'our', 'ours', 'ourselves', 'out', 'over', 'own', 'same', 'she', 'should', 'so', 'some', 'such',
  'than', 'that', 'the', 'their', 'theirs', 'them', 'themselves', 'then', 'there', 'these', 'they',
  'this', 'those', 'through', 'to', 'too', 'under', 'until', 'up', 'very', 'was', 'wasn', 'we', 'were',
  'what', 'when', 'where', 'which', 'while', 'who', 'whom', 'why', 'with', 'won', 'would', 'you', 'your'
]);

/**
 * Tokenize and normalize text into terms
 */
export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .map((term) => term.trim())
    .filter((term) => term.length > 2 && !STOP_WORDS.has(term));
}

/**
 * Compute Term Frequency vector for a document
 */
export function computeTF(terms: string[]): Map<string, number> {
  const tf = new Map<string, number>();
  if (terms.length === 0) return tf;

  for (const term of terms) {
    tf.set(term, (tf.get(term) || 0) + 1);
  }

  // Normalize by total terms
  for (const [term, count] of tf.entries()) {
    tf.set(term, count / terms.length);
  }
  return tf;
}

/**
 * Compute Inverse Document Frequency across all articles
 */
export function computeIDF(documents: string[][]): Map<string, number> {
  const totalDocs = documents.length;
  const docFrequency = new Map<string, number>();

  for (const doc of documents) {
    const uniqueTerms = new Set(doc);
    for (const term of uniqueTerms) {
      docFrequency.set(term, (docFrequency.get(term) || 0) + 1);
    }
  }

  const idf = new Map<string, number>();
  for (const [term, freq] of docFrequency.entries()) {
    // Smoothed logarithmic IDF
    idf.set(term, Math.log(1 + (totalDocs / (1 + freq))));
  }
  return idf;
}

/**
 * Compute cosine similarity between two TF-IDF vectors
 */
export function cosineSimilarity(
  tf1: Map<string, number>,
  tf2: Map<string, number>,
  idf: Map<string, number>
): number {
  let dotProduct = 0;
  let norm1 = 0;
  let norm2 = 0;

  const terms1 = new Set(tf1.keys());
  const terms2 = new Set(tf2.keys());
  const allTerms = new Set([...terms1, ...terms2]);

  for (const term of allTerms) {
    const termIdf = idf.get(term) || 0.1;
    const v1 = (tf1.get(term) || 0) * termIdf;
    const v2 = (tf2.get(term) || 0) * termIdf;

    dotProduct += v1 * v2;
    norm1 += v1 * v1;
    norm2 += v2 * v2;
  }

  if (norm1 === 0 || norm2 === 0) return 0;
  return Number((dotProduct / (Math.sqrt(norm1) * Math.sqrt(norm2))).toFixed(4));
}

export class InternalLinkingEngine {
  private articles: Map<string, Article> = new Map();
  private tokenizedDocs: Map<string, string[]> = new Map();
  private tfVectors: Map<string, Map<string, number>> = new Map();
  private idfVector: Map<string, number> = new Map();
  private recommendations: Map<string, LinkRecommendation> = new Map();

  constructor(initialArticles: Article[]) {
    this.setArticles(initialArticles);
  }

  public setArticles(articles: Article[]): void {
    this.articles.clear();
    this.tokenizedDocs.clear();
    this.tfVectors.clear();

    const allTokenLists: string[][] = [];

    for (const art of articles) {
      this.articles.set(art.slug, art);
      const combinedText = `${art.title} ${art.title} ${art.cluster} ${art.excerpt} ${art.content}`;
      const tokens = tokenize(combinedText);
      this.tokenizedDocs.set(art.slug, tokens);
      allTokenLists.push(tokens);
    }

    this.idfVector = computeIDF(allTokenLists);

    for (const [slug, tokens] of this.tokenizedDocs.entries()) {
      this.tfVectors.set(slug, computeTF(tokens));
    }
  }

  public getArticle(slug: string): Article | undefined {
    return this.articles.get(slug);
  }

  public getAllArticles(): Article[] {
    return Array.from(this.articles.values());
  }

  /**
   * Computes semantic similarity between two articles
   */
  public getSimilarity(slugA: string, slugB: string): number {
    if (slugA === slugB) return 1.0;
    const tfA = this.tfVectors.get(slugA);
    const tfB = this.tfVectors.get(slugB);
    if (!tfA || !tfB) return 0;
    return cosineSimilarity(tfA, tfB, this.idfVector);
  }

  /**
   * Full site graph and crawlability analysis
   */
  public analyzeGraph(approvedEdges: GraphEdge[] = []): EngineAnalysisResult {
    const inboundCounts = new Map<string, number>();
    const outboundCounts = new Map<string, number>();
    const existingSlugs = new Set(this.articles.keys());
    const brokenLinks: { sourceSlug: string; targetSlug: string }[] = [];
    const edges: GraphEdge[] = [];

    // Initialize counts
    for (const slug of existingSlugs) {
      inboundCounts.set(slug, 0);
      outboundCounts.set(slug, 0);
    }

    // Process published articles outbound links
    for (const [slug, article] of this.articles.entries()) {
      for (const targetSlug of article.outboundLinks) {
        if (!existingSlugs.has(targetSlug)) {
          brokenLinks.push({ sourceSlug: slug, targetSlug });
          continue;
        }

        // Valid link
        inboundCounts.set(targetSlug, (inboundCounts.get(targetSlug) || 0) + 1);
        outboundCounts.set(slug, (outboundCounts.get(slug) || 0) + 1);

        edges.push({
          id: `edge-${slug}->${targetSlug}`,
          source: slug,
          target: targetSlug,
          weight: this.getSimilarity(slug, targetSlug),
          state: 'published',
        });
      }
    }

    // Include dynamic approved/published edges from engine pipeline
    for (const edge of approvedEdges) {
      if (edge.state === 'approved' || edge.state === 'published') {
        const edgeId = `edge-${edge.source}->${edge.target}`;
        if (!edges.some((e) => e.id === edgeId)) {
          edges.push(edge);
          inboundCounts.set(edge.target, (inboundCounts.get(edge.target) || 0) + 1);
          outboundCounts.set(edge.source, (outboundCounts.get(edge.source) || 0) + 1);
        }
      }
    }

    const nodes: GraphNode[] = [];
    const orphans: GraphNode[] = [];
    const underlinkedPages: GraphNode[] = [];

    let totalInbound = 0;
    let maxInbound = 0;
    let minInbound = Infinity;

    for (const [slug, article] of this.articles.entries()) {
      const inCount = inboundCounts.get(slug) || 0;
      const outCount = outboundCounts.get(slug) || 0;

      totalInbound += inCount;
      if (inCount > maxInbound) maxInbound = inCount;
      if (inCount < minInbound) minInbound = inCount;

      const isOrphan = inCount === 0;
      // High importance (> 7) or Pillar page should have at least 2 inbound links
      const isUnderlinked = (article.type === 'pillar' && inCount < 3) || (article.importance >= 8 && inCount < 2);

      const node: GraphNode = {
        id: article.id,
        slug: article.slug,
        title: article.title,
        cluster: article.cluster,
        type: article.type,
        importance: article.importance,
        inboundCount: inCount,
        outboundCount: outCount,
        isOrphan,
        isUnderlinked,
      };

      nodes.push(node);
      if (isOrphan) orphans.push(node);
      if (isUnderlinked && !isOrphan) underlinkedPages.push(node);
    }

    const totalDocs = this.articles.size;
    const distribution: LinkDistribution = {
      totalLinks: edges.length,
      averageInbound: totalDocs > 0 ? Number((totalInbound / totalDocs).toFixed(2)) : 0,
      maxInbound: maxInbound,
      minInbound: minInbound === Infinity ? 0 : minInbound,
      orphanCount: orphans.length,
      underlinkedCount: underlinkedPages.length,
    };

    return {
      nodes,
      edges,
      orphans,
      underlinkedPages,
      brokenLinks,
      distribution,
    };
  }

  /**
   * Recommend contextual internal links for a target article
   * Enforces relevance thresholds, max links per source, and non-spam anchor text
   */
  public generateRecommendations(
    targetSlug: string,
    options: {
      minRelevance?: number;
      maxRecommendations?: number;
      preferPillar?: boolean;
    } = {}
  ): LinkRecommendation[] {
    const { minRelevance = 0.20, maxRecommendations = 4, preferPillar = true } = options;
    const targetArticle = this.articles.get(targetSlug);
    if (!targetArticle) return [];

    const candidates: { sourceArticle: Article; score: number }[] = [];

    for (const [slug, article] of this.articles.entries()) {
      // Rule 1: No self-linking
      if (slug === targetSlug) continue;

      // Rule 2: Do not recommend if link already exists
      if (article.outboundLinks.includes(targetSlug)) continue;

      // Rule 3: Spam prevention - skip if source article already has high link density (> 5)
      if (article.outboundLinks.length >= 6) continue;

      let score = this.getSimilarity(slug, targetSlug);

      // Boost score if same cluster or pillar
      if (article.cluster === targetArticle.cluster) score += 0.15;
      if (preferPillar && article.type === 'pillar') score += 0.10;

      if (score >= minRelevance) {
        candidates.push({ sourceArticle: article, score });
      }
    }

    // Sort by descending score
    candidates.sort((a, b) => b.score - a.score);

    const recommendations: LinkRecommendation[] = [];
    const topCandidates = candidates.slice(0, maxRecommendations);

    for (const cand of topCandidates) {
      const anchor = this.suggestAnchorText(cand.sourceArticle, targetArticle);
      const rec: LinkRecommendation = {
        id: `rec-${cand.sourceArticle.slug}->${targetArticle.slug}`,
        sourceSlug: cand.sourceArticle.slug,
        targetSlug: targetArticle.slug,
        anchorText: anchor,
        contextSentence: `Incorporate contextual reference to ${targetArticle.title} inside passage about ${cand.sourceArticle.cluster}.`,
        similarityScore: Number(cand.score.toFixed(3)),
        state: 'recommended',
        reason:
          cand.sourceArticle.type === 'pillar'
            ? 'Connects child topic directly to central cluster pillar page.'
            : `High semantic alignment in ${cand.sourceArticle.cluster} (${Math.round(cand.score * 100)}% match).`,
      };

      recommendations.push(rec);
      this.recommendations.set(rec.id, rec);
    }

    return recommendations;
  }

  /**
   * Synthesize descriptive, human-readable anchor text
   */
  private suggestAnchorText(source: Article, target: Article): string {
    // Generate context-aware anchor
    if (target.type === 'pillar') {
      return `${target.cluster} architecture guide`;
    }

    // Clean title for natural anchor
    const cleaned = target.title
      .replace(/^(the|a|an)\s+/i, '')
      .replace(/:\s*.*$/, '')
      .toLowerCase();

    return cleaned;
  }

  /**
   * Update recommendation state (Recommended -> Approved -> Published)
   */
  public updateRecommendationState(id: string, newState: LinkState): LinkRecommendation | null {
    const rec = this.recommendations.get(id);
    if (!rec) return null;

    rec.state = newState;

    if (newState === 'published') {
      const source = this.articles.get(rec.sourceSlug);
      if (source && !source.outboundLinks.includes(rec.targetSlug)) {
        source.outboundLinks.push(rec.targetSlug);
      }
    }

    return rec;
  }

  /**
   * Add a newly published article to the ecosystem
   */
  public publishNewArticle(newArticle: Article): void {
    this.articles.set(newArticle.slug, newArticle);
    const combinedText = `${newArticle.title} ${newArticle.title} ${newArticle.cluster} ${newArticle.excerpt} ${newArticle.content}`;
    const tokens = tokenize(combinedText);
    this.tokenizedDocs.set(newArticle.slug, tokens);

    // Recompute TF-IDF
    const allTokens = Array.from(this.tokenizedDocs.values());
    this.idfVector = computeIDF(allTokens);

    for (const [slug, tList] of this.tokenizedDocs.entries()) {
      this.tfVectors.set(slug, computeTF(tList));
    }
  }
}
