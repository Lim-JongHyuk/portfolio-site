import Image from "next/image";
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

        {article.sections.length > 0 ? (
          <div className="mt-12 space-y-14 sm:space-y-20">
            {article.sections.map((section, index) => (
              <section key={index}>
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  {section.image ? (
                    <Image
                      src={section.image}
                      alt=""
                      fill
                      sizes="(min-width: 1120px) 1120px, 100vw"
                      className="object-cover"
                      priority={index === 0}
                    />
                  ) : (
                    <Placeholder
                      label={article.title}
                      aspect=""
                      className="h-full w-full"
                    />
                  )}
                </div>
                {section.bodyHtml && (
                  <div
                    className="prose-content mx-auto mt-8 max-w-2xl text-base leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: section.bodyHtml }}
                  />
                )}
              </section>
            ))}
          </div>
        ) : (
          <>
            <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden">
              {article.thumbnail ? (
                <Image
                  src={article.thumbnail}
                  alt=""
                  fill
                  sizes="(min-width: 1120px) 1120px, 100vw"
                  className="object-cover"
                  priority
                />
              ) : (
                <Placeholder label={article.title} aspect="" className="h-full w-full" />
              )}
            </div>
            <div
              className="prose-content mx-auto mt-12 max-w-2xl text-base leading-relaxed"
              dangerouslySetInnerHTML={{ __html: article.contentHtml }}
            />
          </>
        )}
      </div>
    </article>
  );
}
