import ProjectFilterGrid from "@/components/ProjectFilterGrid";
import FadeIn from "@/components/FadeIn";
import { getAllProjects } from "@/lib/content";

export default function ProjectListPage() {
  const projects = getAllProjects();

  return (
    <section className="px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-content">
        <FadeIn>
          <span className="text-xs uppercase tracking-widest text-muted">
            A Curated Selection
          </span>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">
            Our case studies highlight the process behind each project — from
            idea to impact. See how we solve challenges and create design that
            resonates.
          </p>
        </FadeIn>

        <div className="mt-14">
          <ProjectFilterGrid projects={projects} />
        </div>
      </div>
    </section>
  );
}
