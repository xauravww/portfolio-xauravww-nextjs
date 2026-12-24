import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  EnvelopeSimple,
  GlobeHemisphereWest,
  Lightning,
  Robot,
  ShoppingBagOpen,
} from "@phosphor-icons/react/ssr";
import SiteShell from "@/components/site/SiteShell";
import { ActionLink, Card, Chip, SectionLabel } from "@/components/site/MacUI";
import { activeTechStacks, groupTechStacks } from "@/lib/portfolio";
import { CONTACT_EMAIL, SOCIAL_LINKS, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "About Saurav Maheshwari, a full-stack developer building AI agents, automation workflows, and production-grade web applications with React, Next.js, Node.js, and TypeScript.",
  path: "/about",
});

const FOCUS_AREAS = [
  {
    icon: Robot,
    title: "AI Agents & Data Scraping",
    description:
      "Building custom AI agents, LangChain workflows, and live scraping scripts.",
  },
  {
    icon: Lightning,
    title: "Workflow & Social Automation",
    description:
      "Orchestrating Telegram bots, social media automations, and cron pipelines.",
  },
  {
    icon: ShoppingBagOpen,
    title: "E-Commerce & Enterprise Tools",
    description:
      "Developing secure legal systems, project managers, and shopping platforms.",
  },
  {
    icon: GlobeHemisphereWest,
    title: "Communities & Visually Rich Sites",
    description:
      "Crafting international portal hubs and responsive, high-performance landing pages.",
  },
];

const QUICK_FACTS = [
  ["Role", "Full-Stack Developer"],
  ["Focus", "AI agents & automation"],
  ["Education", "B.Tech, Computer Science"],
  ["Stack", "React · Next.js · Node.js"],
];

export default function AboutPage() {
  const techGroups = groupTechStacks(activeTechStacks);

  return (
    <SiteShell appId="about" title="About Me">
      <div className="p-4 sm:p-6 md:p-7">
        <section className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="relative h-[92px] w-[92px] shrink-0 overflow-hidden rounded-[22px] bg-white/5 ring-1 ring-white/15 shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
            <Image
              src="/images/author.jpeg"
              alt="Portrait of Saurav Maheshwari"
              fill
              priority
              sizes="92px"
              className="object-cover"
            />
          </div>

          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
              About Me
            </p>
            <h1 className="mt-1 text-[28px] font-bold leading-tight tracking-tight text-white sm:text-[34px]">
              Saurav Maheshwari
            </h1>
            <p className="mt-1 text-[15px] font-medium text-[#0A84FF]">
              Full-Stack Developer
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <ActionLink href="/projects" variant="accent">
                View projects <ArrowRight size={14} weight="bold" aria-hidden="true" />
              </ActionLink>
              <ActionLink
                href="https://github.com/xauravww"
                external
              >
                GitHub
              </ActionLink>
              <ActionLink href={`mailto:${CONTACT_EMAIL}`}>
                <EnvelopeSimple size={14} weight="bold" aria-hidden="true" />
                Email me
              </ActionLink>
            </div>
          </div>
        </section>

        <section className="mt-6">
          <Card>
            <div className="space-y-3 p-4 text-[14.5px] leading-7 text-white/75 sm:p-5">
              <p>
                I&apos;m a Full-Stack Developer with a strong problem-solving
                mindset and a focus on automation, web scraping, and AI agents. I
                work daily with React, Node.js, TypeScript, and modern database
                designs, building everything from custom social media
                automations and live data agents to secure legal systems,
                e-commerce platforms, and international community portals.
              </p>
              <p>
                I believe in shipping clean, simple, and high-performance code
                that works smoothly. Beyond development, I write about practical
                programming on my blog and contribute to open-source tools.
              </p>
            </div>
            <dl className="divide-y divide-white/[0.06] border-t border-white/[0.06]">
              {QUICK_FACTS.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 px-4 py-2.5 text-[13px] sm:px-5"
                >
                  <dt className="text-white/45">{label}</dt>
                  <dd className="text-right text-white/85">{value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </section>

        <section className="mt-6">
          <SectionLabel>Focus Areas · What I work on</SectionLabel>
          <div className="grid gap-3 sm:grid-cols-2">
            {FOCUS_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <article
                  key={area.title}
                  className="rounded-[10px] border border-white/[0.07] bg-white/[0.07] p-4"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-[7px] bg-[#0A84FF]/15 text-[#64D2FF]">
                    <Icon size={17} weight="duotone" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 text-[14.5px] font-semibold tracking-tight text-white">
                    {area.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-6 text-white/60">
                    {area.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="skills" className="mt-6 scroll-mt-4">
          <SectionLabel>Skills · Tools I build with</SectionLabel>
          <div className="grid gap-3 sm:grid-cols-2">
            {techGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-[10px] border border-white/[0.07] bg-white/[0.07] p-4"
              >
                <h3 className="text-[11px] font-semibold uppercase tracking-wide text-white/45">
                  {group.label}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <li key={tech.id}>
                      <Chip>{tech.name}</Chip>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="beyond-code" className="mt-6 scroll-mt-4">
          <Card>
            <div className="p-4 sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-white/45">
                Beyond code
              </p>
              <h2 className="mt-1 text-[18px] font-semibold tracking-tight text-white">
                Writing, music, and side quests
              </h2>
              <p className="mt-2 max-w-2xl text-[13.5px] leading-6 text-white/65">
                I share practical programming lessons on my Hashnode blog, build
                small experiments to learn new tools, and usually have music on
                while I work. The interactive desktop on the home page includes a
                few of those side projects and a music player.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <ActionLink href="https://xauravww.hashnode.dev" external>
                  Read the blog
                </ActionLink>
                <ActionLink href="/blogs">Recent posts</ActionLink>
              </div>
            </div>
          </Card>
        </section>

        <section id="contact" className="mt-6 scroll-mt-4">
          <div className="rounded-[10px] border border-[#0A84FF]/25 bg-[#0A84FF]/[0.10] p-4 sm:p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#64D2FF]">
              Contact
            </p>
            <h2 className="mt-1 max-w-2xl text-[19px] font-semibold leading-snug tracking-tight text-white">
              Have a project, a role, or an automation idea in mind?
            </h2>
            <p className="mt-2 max-w-xl text-[13.5px] leading-6 text-white/65">
              Send me an email or reach out on any of the platforms below. I
              usually reply within a couple of days.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <ActionLink href={`mailto:${CONTACT_EMAIL}`} variant="accent">
                {CONTACT_EMAIL}
              </ActionLink>
              {SOCIAL_LINKS.map((link) => (
                <ActionLink
                  key={link.href}
                  href={link.href}
                  external
                >
                  {link.label}
                </ActionLink>
              ))}
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
