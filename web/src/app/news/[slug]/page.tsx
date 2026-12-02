import { notFound } from "next/navigation";
import { mapArticleToNews } from "@/lib/mappers/article";
import { getArticleBySlug } from "@/lib/services/content";
import { ArticleDetail } from "./ArticleDetail";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <ArticleDetail
      article={mapArticleToNews(article)}
      body={article.body || article.excerpt}
    />
  );
}
