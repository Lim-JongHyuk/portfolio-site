import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-content">
        <FadeIn>
          <span className="text-xs uppercase tracking-widest text-muted">
            404
          </span>
          <h1 className="mt-4 text-3xl font-medium sm:text-5xl">
            이 페이지는 존재하지 않습니다.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            주소가 바뀌었거나 잘못 입력되었을 수 있어요. 홈에서 다시
            둘러보세요.
          </p>
          <Link
            href="/"
            className="mt-8 inline-block rounded-full border border-ink px-5 py-2 text-sm transition-all duration-200 hover:scale-[1.03] hover:bg-ink hover:text-paper"
          >
            Home으로 돌아가기 →
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
