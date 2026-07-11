import { notFound } from "next/navigation";
import Placeholder from "@/components/Placeholder";
import { getAllArticles, getArticleBySlug } from "@/lib/content";

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export default async function ArticleDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const article = await getArticleBySlug(params.slug);
  if (!article) notFound();

  return (
    <article className="px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-content">
        <span className="text-xs uppercase tracking-widest text-muted">
          {article.category}
        </span>
        <h1 className="mt-4 text-2xl font-medium sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-3 text-sm text-muted">{article.date}</p>

        {article.thumbnail ? (
          <img
            src={article.thumbnail}
            alt=""
            className="mt-10 aspect-[16/9] w-full object-cover"
          />
        ) : (
          <Placeholder label={article.title} className="mt-10 w-full aspect-[16/9]" />
        )}

        <div
          className="prose-content mt-12 max-w-2xl text-base leading-relaxed"
          dangerouslySetInnerHTML={{ __html: article.contentHtml }}
        />
      </div>
    </article>
  );
}
