import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { mapArticleToNews } from "@/lib/mappers/article";
import { getArticleBySlug } from "@/lib/services/content";
import { articleJsonLd, articleMetadata, jsonLdScript } from "@/lib/seo";
import { ArticleDetail } from "./ArticleDetail";

type Params = Promise<{ slug: string }>;

const loadArticle = cache(getArticleBySlug);

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const article = await loadArticle((await params).slug);
  return article ? articleMetadata(mapArticleToNews(article)) : { title: "News" };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const article = await loadArticle((await params).slug);
  if (!article) notFound();

  const news = mapArticleToNews(article);
  const body = article.body || article.excerpt;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(articleJsonLd(news, body)) }} />
      <ArticleDetail article={news} body={body} />
    </>
  );
}
