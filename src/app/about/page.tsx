import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteShell from "@/components/site/SiteShell";
import {
  activeTechStacks,
  groupTechStacks,
} from "@/lib/portfolio";
import { CONTACT_EMAIL, SOCIAL_LINKS, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "About Saurav Maheshwari, a full-stack developer building AI agents, automation workflows, and production-grade web applications with React, Next.js, Node.js, and TypeScript.",
  path: "/about",
});

const FOCUS_AREAS = [
  {
    title: "AI Agents & Data Scraping",
    description:
      "Building custom AI agents, LangChain workflows, and live scraping scripts.",
  },
  {
    title: "Workflow & Social Automation",
    description:
      "Orchestrating Telegram bots, social media automations, and cron pipelines.",
  },
  {
    title: "E-Commerce & Enterprise Tools",
    description:
      "Developing secure legal systems, project managers, and shopping platforms.",
  },
  {
    title: "Communities & Visually Rich Sites",
    description:
      "Crafting international portal hubs and responsive, high-performance landing pages.",
  },
];

export default function AboutPage() {
  const techGroups = groupTechStacks(activeTechStacks);

  return (
    <SiteShell>
      <section className="grid gap-10 md:grid-cols-[minmax(0,1.35fr)_minmax(250px,0.65fr)] md:items-start">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#64D2FF]">
            About me
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
            Saurav Maheshwari
          </h1>
          <p className="mt-4 text-lg font-medium text-[#5AC8FA]">
            Full-Stack Developer
          </p>

          <div className="mt-7 space-y-5 text-[16px] leading-8 text-white/70">
            <p>
              I&apos;m a Full-Stack Developer with a strong problem-solving
              mindset and a focus on automation, web scraping, and AI agents. I
              work daily with React, Node.js, TypeScript, and modern database
              designs, building everything from custom social media automations
              and live data agents to secure legal systems, e-commerce
              platforms, and international community portals.
            </p>
            <p>
              I believe in shipping clean, simple, and high-performance code
              that works smoothly. Beyond development, I write about practical
              programming on my blog and contribute to open-source tools.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#0A84FF] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_18px_rgba(10,132,255,0.35)] transition-colors hover:bg-[#0a78e8]"
            >
              View projects <span aria-hidden="true">→</span>
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white/85 transition-colors hover:bg-white/[0.09] hover:text-white"
            >
              Email me
            </a>
          </div>
        </div>

        <aside className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.25)]">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-white/[0.04]">
            <Image
              src="/images/author.jpeg"
              alt="Portrait of Saurav Maheshwari"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover"
            />
          </div>
          <dl className="space-y-3 px-2 pb-2 pt-4 text-sm">
            <div className="flex items-start justify-between gap-4">
              <dt className="text-white/45">Role</dt>
              <dd className="text-right text-white/80">Full-Stack Developer</dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-white/45">Focus</dt>
              <dd className="text-right text-white/80">AI agents & automation</dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-white/45">Education</dt>
              <dd className="text-right text-white/80">
                B.Tech, Computer Science
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-white/45">Stack</dt>
              <dd className="text-right text-white/80">
                React · Next.js · Node.js
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="mt-20">
        <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#64D2FF]">
          Focus areas
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          What I work on
        </h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {FOCUS_AREAS.map((area, index) => (
            <article
              key={area.title}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5 sm:p-6"
            >
              <span className="font-mono text-xs text-[#64D2FF]">
                0{index + 1}
              </span>
              <h3 className="mt-3 text-[17px] font-semibold tracking-tight text-white">
                {area.title}
              </h3>
              <p className="mt-2 text-[15px] leading-7 text-white/60">
                {area.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="mt-20 scroll-mt-24">
        <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#64D2FF]">
          Skills
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Tools I build with
        </h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {techGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5 sm:p-6"
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-white/55">
                {group.label}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <li
                    key={tech.id}
                    className="rounded-full border border-white/[0.08] bg-white/[0.05] px-3 py-1.5 text-[13px] font-medium text-white/80"
                  >
                    {tech.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="beyond-code" className="mt-20 scroll-mt-24">
        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-6 sm:p-8">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#64D2FF]">
            Beyond code
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white">
            Writing, music, and side quests
          </h2>
          <p className="mt-4 max-w-2xl text-[16px] leading-8 text-white/65">
            I share practical programming lessons on my Hashnode blog, build
            small experiments to learn new tools, and usually have music on
            while I work. The interactive desktop on the home page includes a
            few of those side projects and a music player.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
            <a
              href="https://xauravww.hashnode.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-white/85 transition-colors hover:bg-white/[0.09] hover:text-white"
            >
              Read the blog <span aria-hidden="true">↗</span>
            </a>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-white/85 transition-colors hover:bg-white/[0.09] hover:text-white"
            >
              Recent posts <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section id="contact" className="mt-20 scroll-mt-24">
        <div className="relative overflow-hidden rounded-3xl border border-[#0A84FF]/25 bg-[#0A84FF]/[0.08] p-6 sm:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#0A84FF]/20 blur-3xl"
          />
          <div className="relative">
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#64D2FF]">
              Contact
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Have a project, a role, or an automation idea in mind?
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-8 text-white/65">
              Send me an email or reach out on any of the platforms below. I
              usually reply within a couple of days.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#0A84FF] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_18px_rgba(10,132,255,0.35)] transition-colors hover:bg-[#0a78e8]"
              >
                {CONTACT_EMAIL}
              </a>
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white/80 transition-colors hover:bg-white/[0.09] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
