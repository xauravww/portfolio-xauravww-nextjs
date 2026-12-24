import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import { ActionLink, Chip, SectionLabel } from "@/components/site/MacUI";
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
    <SiteShell appId="experience" title="Work Experience">
      <div className="p-4 sm:p-6 md:p-7">
        <header className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
            Experience
          </p>
          <h1 className="mt-1 text-[28px] font-bold leading-tight tracking-tight text-white sm:text-[34px]">
            Work experience &amp; education.
          </h1>
          <p className="mt-3 text-[14px] leading-6 text-white/60">
            Building full-stack products, automation pipelines, and AI-powered
            workflows in production, on top of a Computer Science foundation.
          </p>
        </header>

        <section aria-label="Work experience" className="mt-6">
          <SectionLabel>Work experience</SectionLabel>
          <div className="space-y-3">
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
                  className="rounded-[10px] border border-white/[0.07] bg-white/[0.06] p-4 sm:p-5"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-[16px] font-semibold leading-tight tracking-tight text-white">
                        {experience.position}
                      </h3>
                      <p className="mt-1 text-[13px] font-medium text-[#0A84FF]">
                        {experience.company}
                      </p>
                    </div>
                    <div className="shrink-0 text-[12px] leading-5 text-white/45 sm:text-right">
                      <p>{dateRange}</p>
                      <p>{experience.location}</p>
                    </div>
                  </div>

                  {points.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-[13.5px] leading-6 text-white/70">
                      {points.map((point, index) => (
                        <li key={index} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#64D2FF]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {experience.skills?.length > 0 && (
                    <ul
                      aria-label={`${experience.position} skills`}
                      className="mt-4 flex flex-wrap gap-1.5"
                    >
                      {experience.skills.map((skill) => (
                        <li key={skill}>
                          <Chip className="px-2 py-0.5 text-[11.5px]">
                            {skill}
                          </Chip>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section id="education" className="mt-6 scroll-mt-4">
          <SectionLabel>Education · Academic background</SectionLabel>
          <div className="grid gap-3 md:grid-cols-2">
            {activeEducations.map((education) => (
              <article
                key={education.id}
                className="rounded-[10px] border border-white/[0.07] bg-white/[0.06] p-4"
              >
                <h3 className="text-[14.5px] font-semibold leading-snug tracking-tight text-white">
                  {education.institution}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-[#0A84FF]">
                  {education.degree}
                  {education.field ? ` in ${education.field}` : ""}
                </p>
                <p className="mt-2 text-[12px] text-white/45">
                  {formatDateRange(
                    education.startDate,
                    education.endDate,
                    education.isCurrentlyStudying
                  )}
                  {education.location ? ` · ${education.location}` : ""}
                </p>
                {education.gpa && (
                  <p className="mt-2 text-[12.5px] text-white/60">
                    GPA / Score:{" "}
                    <span className="text-white/85">{education.gpa}</span>
                  </p>
                )}
                {education.description && (
                  <p className="mt-2 text-[13px] leading-6 text-white/60">
                    {education.description}
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="mt-5 px-1">
            <ActionLink href="/projects">
              See the projects I&apos;ve built <span aria-hidden="true">→</span>
            </ActionLink>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
