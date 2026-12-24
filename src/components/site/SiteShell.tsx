import Link from "next/link";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/seo";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/blogs", label: "Blog" },
];

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-dvh overflow-y-auto scroll-smooth bg-[#08090c] text-white selection:bg-[#0A84FF]/40">
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(60rem 36rem at 12% -8%, rgba(10,132,255,0.20), transparent 62%), radial-gradient(44rem 30rem at 95% 8%, rgba(90,200,250,0.10), transparent 60%), linear-gradient(180deg, #08090c 0%, #090a0f 55%, #070709 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 80% 55% at 50% 0%, black 10%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 55% at 50% 0%, black 10%, transparent 75%)",
          }}
        />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#08090c]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-8">
          <Link
            href="/"
            aria-label="Saurav Maheshwari — open interactive desktop"
            className="group flex shrink-0 items-center gap-2.5"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-gradient-to-b from-[#5AC8FA] to-[#0A84FF] text-[12px] font-bold text-white shadow-[0_4px_14px_rgba(10,132,255,0.35)]">
              SM
            </span>
            <span className="hidden text-[14px] font-semibold tracking-tight text-white/90 transition-colors group-hover:text-white md:inline">
              Saurav Maheshwari
            </span>
          </Link>

          <nav
            aria-label="Portfolio sections"
            className="flex items-center gap-0.5 text-[13px] font-medium text-white/65"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-2.5 py-1.5 transition-colors hover:bg-white/[0.06] hover:text-white sm:px-3"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="relative mx-auto w-full max-w-5xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        {children}
      </main>

      <footer className="relative border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-5xl flex-col gap-7 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight text-white">
              Saurav Maheshwari
            </p>
            <p className="mt-1.5 max-w-md text-sm leading-6 text-white/55">
              Full-Stack Developer building AI agents, automations, and
              production-grade web applications.
            </p>
            <Link
              href="/"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#64D2FF] transition-colors hover:text-white"
            >
              <span aria-hidden="true">←</span> Open the interactive desktop
            </Link>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm text-white/65">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="transition-colors hover:text-white"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
