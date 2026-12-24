import type { Metadata } from "next";
import Image from "next/image";
import SiteShell from "@/components/site/SiteShell";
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
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0A84FF] px-3.5 py-1.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#0a78e8]"
        >
          View live <span aria-hidden="true">↗</span>
        </a>
      )}
      {repo && !project.repoPrivate && (
        <a
          href={repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[13px] font-semibold text-white/80 transition-colors hover:bg-white/[0.09] hover:text-white"
        >
          Source code <span aria-hidden="true">↗</span>
        </a>
      )}
      {project.repoPrivate && (
        <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[13px] font-medium text-white/50">
          Private source
        </span>
      )}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <SiteShell>
      <header className="max-w-3xl">
        <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#64D2FF]">
          Selected work
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl">
          Projects I&apos;ve built and shipped.
        </h1>
        <p className="mt-5 text-[17px] leading-8 text-white/65">
          {liveProjects.length} live projects spanning AI agents, Telegram bots,
          workflow automation, developer utilities, mobile apps, and full-stack
          web platforms.
        </p>
      </header>

      <section aria-label="Live projects" className="mt-12 grid gap-5 md:grid-cols-2">
        {liveProjects.map((project, index) => {
          const labelStyle = project.label
            ? getLabelStyle(project.label)
            : null;

          return (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.035] shadow-[0_20px_50px_rgba(0,0,0,0.18)] transition-colors hover:border-white/[0.14]"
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

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-xl font-semibold leading-tight tracking-tight text-white">
                    {project.title}
                  </h2>
                  <span className="shrink-0 rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-white/55">
                    {project.difficulty}
                  </span>
                </div>

                <p className="mt-3 text-[15px] leading-7 text-white/65">
                  {project.description}
                </p>

                {project.techStacks?.length > 0 && (
                  <ul
                    aria-label={`${project.title} technologies`}
                    className="mt-5 flex flex-wrap gap-1.5"
                  >
                    {project.techStacks.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-white/[0.06] bg-white/[0.05] px-2.5 py-1 text-[12px] font-medium text-white/65"
                      >
                        {tech}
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

      <section id="archive" className="mt-20 scroll-mt-24">
        <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#64D2FF]">
          Archive
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Earlier projects and experiments
        </h2>
        <p className="mt-3 max-w-2xl text-[16px] leading-8 text-white/60">
          Older builds kept for reference, including early React mini-projects
          and prototypes.
        </p>

        <div className="mt-7 divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03]">
          {archivedProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6"
            >
              <div className="min-w-0">
                <h3 className="text-[17px] font-semibold tracking-tight text-white/90">
                  {project.title}
                </h3>
                <p className="mt-1.5 max-w-2xl text-[14px] leading-6 text-white/55">
                  {project.description}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                {project.url?.live && (
                  <a
                    href={project.url.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[12px] font-semibold text-white/75 transition-colors hover:bg-white/[0.09] hover:text-white"
                  >
                    Live <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.url?.repo && !project.repoPrivate && (
                  <a
                    href={project.url.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[12px] font-semibold text-white/75 transition-colors hover:bg-white/[0.09] hover:text-white"
                  >
                    Code <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
