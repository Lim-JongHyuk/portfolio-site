import Image from "next/image";
import Placeholder from "@/components/Placeholder";
import FadeIn from "@/components/FadeIn";

const GALLERY: { label: string; image?: string }[] = [
  { label: "Branding" },
  { label: "Editorial" },
  { label: "Packaging" },
  { label: "Typography" },
  { label: "Poster" },
  { label: "Illustration" },
];

export default function GraphicPage() {
  return (
    <section className="px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-content">
        <FadeIn>
          <span className="text-xs uppercase tracking-widest text-muted">
            Graphic
          </span>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">
            UX 케이스 스터디 너머, 브랜딩·에디토리얼·패키징 등 제가 다루는
            그래픽 디자인의 톤앤매너를 한눈에 모아뒀습니다.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY.map((item, i) => (
            <FadeIn key={item.label} delay={i * 0.05}>
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out hover:scale-105"
                  />
                ) : (
                  <Placeholder label={item.label} aspect="" className="h-full w-full" />
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
