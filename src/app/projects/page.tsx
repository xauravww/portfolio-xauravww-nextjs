import type { Metadata } from "next";
import Image from "next/image";
import SiteShell from "@/components/site/SiteShell";
import { ActionLink, Card, Chip, SectionLabel } from "@/components/site/MacUI";
import {
  archivedProjects,
  liveProjects,
  type PortfolioProject,
} from "@/lib/portfolio";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description:
    "Projects by Saurav Maheshwari: AI agents, Telegram bots, automation tools, developer utilities, mobile apps, and production web applications.",
  path: "/projects",
});

const LABEL_STYLES: Record<string, { dot: string; text: string; border: string }> = {
  stable: {
    dot: "#30D158",
    text: "#86EFAC",
    border: "rgba(48, 209, 88, 0.38)",
  },
  beta: {
    dot: "#FFD60A",
    text: "#FDE047",
    border: "rgba(255, 214, 10, 0.38)",
  },
  "in dev": {
    dot: "#0A84FF",
    text: "#93C5FD",
    border: "rgba(10, 132, 255, 0.42)",
  },
  "under development": {
    dot: "#0A84FF",
    text: "#93C5FD",
    border: "rgba(10, 132, 255, 0.42)",
  },
  paused: {
    dot: "#98989D",
    text: "#D4D4D8",
    border: "rgba(152, 152, 157, 0.35)",
  },
};

function getLabelStyle(label: string) {
  return (
    LABEL_STYLES[label.trim().toLowerCase()] || {
      dot: "#98989D",
      text: "#E4E4E7",
      border: "rgba(255, 255, 255, 0.22)",
    }
  );
}

function ProjectLinks({ project }: { project: PortfolioProject }) {
  const repo = project.url?.repo;
  const live = project.url?.live;

  return (
    <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
      {live && (
        <ActionLink
          href={live}
          variant="accent"
          external
          className="px-3 py-1.5 text-[12.5px]"
        >
          View live <span aria-hidden="true">↗</span>
        </ActionLink>
      )}
      {repo && !project.repoPrivate && (
        <ActionLink
          href={repo}
          external
          className="px-3 py-1.5 text-[12.5px]"
        >
          Source code <span aria-hidden="true">↗</span>
        </ActionLink>
      )}
      {project.repoPrivate && (
        <span className="inline-flex items-center rounded-[6px] border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[12.5px] font-medium text-white/50">
          Private source
        </span>
      )}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <SiteShell appId="projects" title="Projects">
      <div className="p-4 sm:p-6 md:p-7">
        <header className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
            Selected work
          </p>
          <h1 className="mt-1 text-[28px] font-bold leading-tight tracking-tight text-white sm:text-[34px]">
            Projects I&apos;ve built and shipped.
          </h1>
          <p className="mt-3 text-[14px] leading-6 text-white/60">
            {liveProjects.length} live projects spanning AI agents, Telegram bots,
            workflow automation, developer utilities, mobile apps, and full-stack
            web platforms.
          </p>
        </header>

        <section
          aria-label="Live projects"
          className="mt-5 grid gap-4 md:grid-cols-2"
        >
          {liveProjects.map((project, index) => {
            const labelStyle = project.label
              ? getLabelStyle(project.label)
              : null;

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-white/[0.07] bg-white/[0.06] transition-colors hover:border-white/[0.14]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-white/[0.04]">
                  <Image
                    src={project.img}
                    alt={`${project.title} project preview`}
                    fill
                    priority={index < 2}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {project.label && labelStyle && (
                    <span
                      className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-md"
                      style={{
                        background: "rgba(18, 18, 20, 0.78)",
                        border: `1px solid ${labelStyle.border}`,
                        color: labelStyle.text,
                      }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: labelStyle.dot }}
                      />
                      {project.label}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-[16px] font-semibold leading-tight tracking-tight text-white">
                      {project.title}
                    </h2>
                    <span className="shrink-0 rounded-[5px] border border-white/[0.08] bg-white/[0.05] px-2 py-1 text-[11px] font-medium text-white/55">
                      {project.difficulty}
                    </span>
                  </div>

                  <p className="mt-2 text-[13.5px] leading-6 text-white/65">
                    {project.description}
                  </p>

                  {project.techStacks?.length > 0 && (
                    <ul
                      aria-label={`${project.title} technologies`}
                      className="mt-4 flex flex-wrap gap-1.5"
                    >
                      {project.techStacks.map((tech) => (
                        <li key={tech}>
                          <Chip className="px-2 py-0.5 text-[11.5px]">
                            {tech}
                          </Chip>
                        </li>
                      ))}
                    </ul>
                  )}

                  <ProjectLinks project={project} />
                </div>
              </article>
            );
          })}
        </section>

        <section id="archive" className="mt-7 scroll-mt-4">
          <SectionLabel>Archive · Earlier projects and experiments</SectionLabel>
          <p className="mb-3 max-w-2xl px-1 text-[13px] leading-6 text-white/55">
            Older builds kept for reference, including early React mini-projects
            and prototypes.
          </p>

          <Card>
            <div className="divide-y divide-white/[0.06]">
              {archivedProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                >
                  <div className="min-w-0">
                    <h3 className="text-[14px] font-semibold tracking-tight text-white/90">
                      {project.title}
                    </h3>
                    <p className="mt-1 max-w-2xl text-[12.5px] leading-5 text-white/55">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    {project.url?.live && (
                      <ActionLink
                        href={project.url.live}
                        external
                        className="px-2.5 py-1 text-[12px]"
                      >
                        Live <span aria-hidden="true">↗</span>
                      </ActionLink>
                    )}
                    {project.url?.repo && !project.repoPrivate && (
                      <ActionLink
                        href={project.url.repo}
                        external
                        className="px-2.5 py-1 text-[12px]"
                      >
                        Code <span aria-hidden="true">↗</span>
                      </ActionLink>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </Card>
        </section>
      </div>
    </SiteShell>
  );
}
