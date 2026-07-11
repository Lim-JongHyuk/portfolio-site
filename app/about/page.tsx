import Placeholder from "@/components/Placeholder";
import ServiceGallery from "@/components/ServiceGallery";
import FadeIn from "@/components/FadeIn";

const TOOLS = ["Figma", "Framer", "Notion", "Adobe XD", "VS Code"];

const EXPERIENCE = [
  { period: "2024 — Present", role: "Freelance Product Designer" },
  { period: "2022 — 2024", role: "Product Designer @ Example Studio" },
  { period: "2021 — 2022", role: "UI/UX Intern @ Example Co." },
];

const INTERESTS = ["타이포그래피", "인터랙션 디자인", "사진", "러닝", "여행"];

const DO_LIST = ["Design", "Prototype", "Direct", "Ship"];

export default function AboutPage() {
  return (
    <section className="px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-content">
        <FadeIn>
          <span className="text-xs uppercase tracking-widest text-muted">
            About
          </span>
          <h1 className="mt-4 max-w-2xl text-2xl font-medium leading-snug sm:text-4xl">
            Design is more than visuals — it&apos;s about creating work that
            resonates, inspires, and grows with the people it serves.
          </h1>
        </FadeIn>

        <FadeIn delay={0.1} className="mt-14">
          <Placeholder label="Profile" className="aspect-[16/7] w-full" />
        </FadeIn>

        <FadeIn delay={0.15} className="mt-16">
          <ServiceGallery />
        </FadeIn>

        <div className="mt-20 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <FadeIn delay={0}>
            <h2 className="text-sm uppercase tracking-wide text-muted">Tool</h2>
            <ul className="mt-4 space-y-2 text-base">
              {TOOLS.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.05}>
            <h2 className="text-sm uppercase tracking-wide text-muted">
              Experience
            </h2>
            <ul className="mt-4 space-y-4 text-base">
              {EXPERIENCE.map((item) => (
                <li key={item.role}>
                  <p className="text-xs text-muted">{item.period}</p>
                  <p>{item.role}</p>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="text-sm uppercase tracking-wide text-muted">
              Interest
            </h2>
            <ul className="mt-4 space-y-2 text-base">
              {INTERESTS.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.15}>
            <h2 className="text-sm uppercase tracking-wide text-muted">Do</h2>
            <ul className="mt-4 space-y-2 text-base">
              {DO_LIST.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
