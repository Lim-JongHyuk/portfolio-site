import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const SERVICES = [
  {
    index: "01",
    title: "브랜드 아이덴티티 & 그래픽 디자인",
    description:
      "로고타입, 컬러·타이포 시스템부터 패키징, SNS 콘텐츠까지 브랜드의 톤앤매너를 하나의 시각 언어로 정리합니다.",
    includes: ["로고 & 아이덴티티 시스템", "패키징 / 사이니지 디자인", "SNS·콘텐츠 디자인"],
    timeline: "평균 4~6주",
  },
  {
    index: "02",
    title: "웹사이트 & 프로덕트 디자인",
    description:
      "UX 리서치와 와이어프레임부터 반응형 웹/앱 UI 디자인까지, 사용자가 목적을 빠르게 달성하는 인터페이스를 설계합니다.",
    includes: ["UX 설계 & 와이어프레임", "반응형 웹 / 앱 UI 디자인", "디자인 시스템 구축"],
    timeline: "평균 6~8주",
  },
  {
    index: "03",
    title: "SEO 최적화 설계",
    description:
      "메타 태그, 시맨틱 마크업, 사이트 구조 등 기술적 SEO 요소를 디자인 단계부터 반영해 지속 가능한 유입을 만듭니다.",
    includes: ["기술적 SEO 설계", "시맨틱 마크업 구조화", "검색엔진 친화적 UX"],
    timeline: "평균 2~4주",
  },
  {
    index: "04",
    title: "풀스택 퍼블리싱 & 호스팅",
    description:
      "Figma, Framer, Webflow, 워드프레스 등 다양한 플랫폼으로 직접 퍼블리싱하고, 웹호스팅·도메인·SSL까지 함께 관리합니다.",
    includes: ["웹빌더 / CMS 퍼블리싱", "웹호스팅 & 도메인 연결", "SSL 보안 인증 설정"],
    timeline: "평균 2~5주",
  },
];

export default function ServicesPage() {
  return (
    <section className="px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-content">
        <FadeIn>
          <span className="text-xs uppercase tracking-widest text-muted">
            Services
          </span>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">
            디자인부터 퍼블리싱까지, 프로젝트 규모와 목적에 맞춰 필요한
            범위만 골라 진행할 수 있습니다.
          </p>
        </FadeIn>

        <div className="mt-14">
          {SERVICES.map((service, i) => (
            <FadeIn key={service.index} delay={i * 0.06}>
              <div className="grid gap-6 border-t border-line py-10 sm:grid-cols-[auto_1fr] sm:gap-10">
                <span className="text-xs text-muted">{service.index}</span>
                <div>
                  <h2 className="text-xl font-medium">{service.title}</h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.includes.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line px-3 py-1 text-xs text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs uppercase tracking-wide text-muted">
                    {service.timeline}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1}>
          <div className="mt-4 border-t border-line pt-10">
            <p className="text-sm text-muted">
              프로젝트 범위와 일정은 요청 내용에 따라 달라질 수 있어요.
              간단한 소개만 남겨주셔도 빠르게 회신드립니다.
            </p>
            <Link
              href="/#contact"
              className="mt-6 inline-block rounded-full border border-ink px-5 py-2 text-sm transition-all duration-200 hover:scale-[1.03] hover:bg-ink hover:text-paper"
            >
              프로젝트 문의하기 →
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
