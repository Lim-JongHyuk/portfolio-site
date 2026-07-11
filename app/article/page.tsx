import ArticleListItem from "@/components/ArticleListItem";
import FadeIn from "@/components/FadeIn";
import { getAllArticles } from "@/lib/content";

export default function ArticleListPage() {
  const articles = getAllArticles();

  return (
    <section className="px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-content">
        <FadeIn>
          <span className="text-xs uppercase tracking-widest text-muted">
            Article
          </span>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">
            작업하면서 얻은 생각과 과정을 기록합니다.
          </p>
        </FadeIn>

        <div className="mt-10">
          {articles.map((article, i) => (
            <FadeIn key={article.slug} delay={i * 0.06}>
              <ArticleListItem article={article} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
