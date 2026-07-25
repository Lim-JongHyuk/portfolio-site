import Image from "next/image";
import Link from "next/link";
import Placeholder from "./Placeholder";
import type { ArticleMeta } from "@/lib/content";

export default function ArticleListItem({ article }: { article: ArticleMeta }) {
  const isExternal = Boolean(article.externalUrl);

  const content = (
    <>
      <div className="flex gap-4 sm:items-center">
        {!isExternal && (
          <div className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden sm:w-28">
            {article.thumbnail ? (
              <Image
                src={article.thumbnail}
                alt=""
                fill
                sizes="112px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            ) : (
              <Placeholder
                label={article.title}
                aspect=""
                className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
              />
            )}
          </div>
        )}
        <div>
          <span className="text-xs uppercase tracking-wide text-muted">
            {article.category}
          </span>
          <h3 className="mt-1 text-lg font-medium group-hover:opacity-60">
            {article.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{article.excerpt}</p>
        </div>
      </div>
      <span className="text-xs text-muted">
        {isExternal ? "Brunch ↗" : article.date}
      </span>
    </>
  );

  const className =
    "group flex flex-col gap-4 border-t border-line py-6 first:border-t-0 sm:flex-row sm:items-center sm:justify-between";

  if (isExternal) {
    return (
      <a
        href={article.externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={`/article/${article.slug}`} className={className}>
      {content}
    </Link>
  );
}
