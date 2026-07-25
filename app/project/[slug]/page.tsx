import Image from "next/image";
import { notFound } from "next/navigation";
import Placeholder from "@/components/Placeholder";
import { getAllProjects, getProjectBySlug } from "@/lib/content";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = await getProjectBySlug(params.slug);
  if (!project) notFound();

  const meta = [
    { label: "Year", value: project.year },
    { label: "Type", value: project.type },
    { label: "Client", value: project.client },
    { label: "Timeline", value: project.timeline },
  ];

  return (
    <article className="px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-content">
        <span className="text-xs uppercase tracking-widest text-muted">
          {project.category}
        </span>
        <h1 className="mt-4 text-2xl font-medium sm:text-4xl">{project.title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
          {project.intro}
        </p>

        {project.hasWebsiteButton && (
          <div className="mt-6">
            {project.websiteUrl ? (
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full border border-ink px-5 py-2 text-sm transition-all duration-200 hover:scale-[1.03] hover:bg-ink hover:text-paper"
              >
                View Website →
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="inline-block cursor-not-allowed rounded-full border border-line px-5 py-2 text-sm text-muted"
              >
                View Website (준비중)
              </span>
            )}
            <p className="mt-3 max-w-2xl text-xs text-muted">
              * 비밀유지(NDA) 프로젝트로 인해, 실제 웹사이트 대신 더미(Dummy) 콘텐츠로
              재구성한 데모입니다.
            </p>
          </div>
        )}

        <dl className="mt-10 grid grid-cols-2 gap-y-6 border-y border-line py-6 text-sm sm:grid-cols-4">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="text-xs uppercase tracking-wide text-muted">
                {item.label}
              </dt>
              <dd className="mt-1">{item.value}</dd>
            </div>
          ))}
        </dl>

        {project.sections.length > 0 ? (
          <div className="mt-16 space-y-16 sm:space-y-24">
            {project.sections.map((section, index) => {
              const image =
                section.image || (index === 0 ? project.thumbnail : undefined);
              return (
                <section key={index}>
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    {image ? (
                      <Image
                        src={image}
                        alt=""
                        fill
                        sizes="(min-width: 1120px) 1120px, 100vw"
                        className="object-cover"
                        priority={index === 0}
                      />
                    ) : (
                      <Placeholder
                        label={project.title}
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
              );
            })}
          </div>
        ) : (
          <>
            <div className="relative mt-16 aspect-[16/9] w-full overflow-hidden">
              {project.thumbnail ? (
                <Image
                  src={project.thumbnail}
                  alt=""
                  fill
                  sizes="(min-width: 1120px) 1120px, 100vw"
                  className="object-cover"
                  priority
                />
              ) : (
                <Placeholder label={project.title} aspect="" className="h-full w-full" />
              )}
            </div>
            <div
              className="prose-content mx-auto mt-12 max-w-2xl text-base leading-relaxed"
              dangerouslySetInnerHTML={{ __html: project.contentHtml }}
            />
          </>
        )}
      </div>
    </article>
  );
}
