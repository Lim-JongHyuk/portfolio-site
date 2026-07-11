import Link from "next/link";
import PhilosophyCard from "@/components/PhilosophyCard";
import ProjectCard from "@/components/ProjectCard";
import ContactSection from "@/components/ContactSection";
import FadeIn from "@/components/FadeIn";
import TypewriterHeadline from "@/components/TypewriterHeadline";
import { getAllProjects } from "@/lib/content";

const PRINCIPLES = [
  {
    index: "01",
    titleKo: "직관적 행동 유도성",
    titleEn: "Intuitive Affordance",
    description:
      "직관적 어포던스는 사용자가 가능한 행동을 즉시 인식하게 하는 시각적 단서입니다. 설명 없이 상호작용을 유도하여, 학습이 필요 없는 초기 경험을 제공합니다.",
  },
  {
    index: "02",
    titleKo: "매끄러운 사용성",
    titleEn: "Seamless Usability",
    description:
      "매끄러운 사용성은 사용자가 인지적 마찰 없이 얼마나 쉽게 목표를 달성하는지를 측정합니다. 작업을 빠르게 완료하고 스트레스를 최소화하여, 인터페이스가 느껴지지 않는 만족스러운 경험을 만듭니다.",
  },
  {
    index: "03",
    titleKo: "전략적 효율성",
    titleEn: "Strategic Efficiency",
    description:
      "전략적 효율성은 낭비되는 노력과 비용을 최소화하면서 생산성을 극대화합니다. 비즈니스 목표에 부합하는 솔루션을 통해 워크플로우를 최적화하고 측정 가능한 가치를 제공합니다.",
  },
];

export default function HomePage() {
  const projects = getAllProjects();

  return (
    <>
      <section className="px-6 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-content">
          <TypewriterHeadline />

          <div className="mt-16">
            {PRINCIPLES.map((p, i) => (
              <FadeIn key={p.index} delay={i * 0.08}>
                <PhilosophyCard {...p} />
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.1}>
            <Link
              href="/#contact"
              className="mt-10 inline-block rounded-full border border-ink px-5 py-2 text-sm transition-all duration-200 hover:scale-[1.03] hover:bg-ink hover:text-paper"
            >
              Book a call →
            </Link>
          </FadeIn>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10">
        <div className="mx-auto max-w-content">
          <FadeIn>
            <span className="text-xs uppercase tracking-widest text-muted">
              (001)
            </span>
            <div className="mt-2 flex items-end justify-between">
              <h2 className="text-xl font-medium uppercase tracking-tight">
                Explore the stories behind our work
              </h2>
              <Link
                href="/project"
                className="group relative w-fit text-sm"
              >
                View all →
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-ink transition-all duration-300 ease-out group-hover:w-full" />
              </Link>
            </div>
          </FadeIn>

          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            {projects.map((project, i) => (
              <FadeIn key={project.slug} delay={i * 0.08}>
                <ProjectCard project={project} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
