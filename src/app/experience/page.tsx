import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/site/SiteShell";
import {
  activeEducations,
  activeExperiences,
  formatDateRange,
  splitDescription,
} from "@/lib/portfolio";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Experience",
  description:
    "Work experience and education of Saurav Maheshwari: full-stack development, browser automation, AI workflows, and a B.Tech in Computer Science.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <SiteShell>
      <header className="max-w-3xl">
        <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#64D2FF]">
          Experience
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl">
          Work experience &amp; education.
        </h1>
        <p className="mt-5 text-[17px] leading-8 text-white/65">
          Building full-stack products, automation pipelines, and AI-powered
          workflows in production, on top of a Computer Science foundation.
        </p>
      </header>

      <section aria-label="Work experience" className="mt-12 space-y-5">
        {activeExperiences.map((experience) => {
          const points = splitDescription(experience.description);
          const dateRange = formatDateRange(
            experience.startDate,
            experience.endDate,
            experience.isCurrentJob
          );

          return (
            <article
              key={experience.id}
              className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.16)] sm:p-8"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {experience.position}
                  </h2>
                  <p className="mt-1.5 text-[16px] font-medium text-[#5AC8FA]">
                    {experience.company}
                  </p>
                </div>
                <div className="shrink-0 text-sm leading-6 text-white/50 sm:text-right">
                  <p>{dateRange}</p>
                  <p>{experience.location}</p>
                </div>
              </div>

              {points.length > 0 && (
                <ul className="mt-6 space-y-3 text-[15px] leading-7 text-white/70">
                  {points.map((point, index) => (
                    <li key={index} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#64D2FF]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}

              {experience.skills?.length > 0 && (
                <ul
                  aria-label={`${experience.position} skills`}
                  className="mt-6 flex flex-wrap gap-1.5"
                >
                  {experience.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-white/[0.06] bg-white/[0.05] px-2.5 py-1 text-[12px] font-medium text-white/65"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </section>

      <section id="education" className="mt-20 scroll-mt-24">
        <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#64D2FF]">
          Education
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Academic background
        </h2>

        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {activeEducations.map((education) => (
            <article
              key={education.id}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5 sm:p-6"
            >
              <h3 className="text-[18px] font-semibold leading-snug tracking-tight text-white">
                {education.institution}
              </h3>
              <p className="mt-1.5 text-[15px] font-medium text-[#5AC8FA]">
                {education.degree}
                {education.field ? ` in ${education.field}` : ""}
              </p>
              <p className="mt-3 text-sm text-white/50">
                {formatDateRange(
                  education.startDate,
                  education.endDate,
                  education.isCurrentlyStudying
                )}
                {education.location ? ` · ${education.location}` : ""}
              </p>
              {education.gpa && (
                <p className="mt-2 text-sm text-white/65">
                  GPA / Score: <span className="text-white/85">{education.gpa}</span>
                </p>
              )}
              {education.description && (
                <p className="mt-3 text-[15px] leading-7 text-white/60">
                  {education.description}
                </p>
              )}
            </article>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#64D2FF] transition-colors hover:text-white"
          >
            See the projects I&apos;ve built <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
