export type PublicSourceRow = {
  id: string;
  name: string;
  baseUrl: string;
  type: string;
  trustLevel: string;
  targetSection: string;
  verifiedAt: string | null;
  lastFetchedAt: string | null;
  ingestCount: number;
  articlesPublished: number;
};
