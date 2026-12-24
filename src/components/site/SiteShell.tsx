import Link from "next/link";
import type { ReactNode } from "react";
import { AppleLogo, BatteryHigh, CaretLeft, WifiHigh } from "@phosphor-icons/react/ssr";
import AppIcon from "@/components/os/AppIcon";
import Wallpaper from "@/components/os/Wallpaper";

const NAV_LINKS = [
  { id: "about", href: "/about", label: "About" },
  { id: "projects", href: "/projects", label: "Projects" },
  { id: "experience", href: "/experience", label: "Experience" },
  { id: "blogs", href: "/blogs", label: "Blog" },
];

const DOCK_APPS = [
  { id: "desktop", appId: "safari", href: "/", label: "Desktop" },
  { id: "about", appId: "about", href: "/about", label: "About Me" },
  { id: "projects", appId: "projects", href: "/projects", label: "Projects" },
  { id: "experience", appId: "experience", href: "/experience", label: "Work Experience" },
  { id: "blogs", appId: "blogs", href: "/blogs", label: "Blog Posts" },
];

const DOCK_SOCIALS = [
  { id: "github", appId: "github", href: "https://github.com/xauravww", label: "GitHub" },
  { id: "linkedin", appId: "linkedin", href: "https://www.linkedin.com/in/itsmesaurav", label: "LinkedIn" },
  { id: "x", appId: "x", href: "https://x.com/xauravww", label: "X" },
];

type SiteShellProps = {
  children: ReactNode;
  appId?: string;
  title?: string;
};

export default function SiteShell({
  children,
  appId = "about",
  title = "Portfolio",
}: SiteShellProps) {
  return (
    <div
      className="relative h-dvh overflow-hidden text-white"
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", "Inter", system-ui, sans-serif',
      }}
    >
      <Wallpaper />

      {/* macOS menu bar */}
      <header className="fixed inset-x-0 top-0 z-[150] flex h-7 select-none items-center justify-between border-b border-white/[0.06] bg-[#1c1c1e]/95 px-2 text-[11px] backdrop-blur-2xl">
        <div className="flex min-w-0 items-center">
          <Link
            href="/"
            aria-label="Saurav Maheshwari — open interactive desktop"
            className="flex h-7 items-center rounded px-2.5 transition-colors hover:bg-white/10"
          >
            <AppleLogo size={13} weight="fill" />
          </Link>
          <span className="hidden px-2 font-semibold text-white/90 sm:inline">{title}</span>
          <nav aria-label="Portfolio sections" className="flex items-center">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                aria-current={appId === link.id ? "page" : undefined}
                className={`flex h-7 items-center rounded px-2 text-[11px] transition-colors ${
                  appId === link.id
                    ? "bg-white/15 text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-0.5 px-1 text-white/70">
          <span className="hidden items-center px-1.5 sm:flex" aria-hidden="true">
            <WifiHigh size={15} weight="bold" />
          </span>
          <span className="flex items-center px-1.5" aria-hidden="true">
            <BatteryHigh size={18} weight="bold" />
          </span>
        </div>
      </header>

      {/* Floating macOS window */}
      <div className="relative z-10 flex h-dvh flex-col px-2 pb-[74px] pt-[36px] sm:px-6 sm:pb-[92px] sm:pt-[46px]">
        <section
          aria-label={title}
          className="mx-auto flex h-full w-full max-w-[1120px] flex-col overflow-hidden rounded-[14px] sm:rounded-[12px]"
          style={{
            background: "rgba(30, 30, 30, 0.65)",
            backdropFilter: "blur(25px) saturate(160%)",
            WebkitBackdropFilter: "blur(25px) saturate(160%)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            boxShadow:
              "0 0 1px rgba(0,0,0,0.3), 0 4px 12px rgba(0,0,0,0.15), 0 20px 40px rgba(0,0,0,0.3)",
          }}
        >
          {/* Title bar */}
          <div className="relative flex h-[44px] shrink-0 select-none items-center border-b border-white/[0.07] bg-white/[0.04] px-3 sm:h-[32px] sm:border-b-0 sm:bg-transparent">
            <Link
              href="/"
              className="flex items-center gap-1 text-[15px] font-normal text-[#0A84FF] transition-opacity active:opacity-60 sm:hidden"
            >
              <CaretLeft size={20} weight="bold" className="-ml-1.5" />
              <span>Home</span>
            </Link>

            <div className="z-10 hidden items-center gap-[8px] sm:flex" aria-hidden="true">
              <span className="h-[12px] w-[12px] rounded-full bg-[#FF5F57] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.18)]" />
              <span className="h-[12px] w-[12px] rounded-full bg-[#FEBC2E] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.18)]" />
              <span className="h-[12px] w-[12px] rounded-full bg-[#28C840] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.18)]" />
            </div>

            <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-[16px] font-semibold tracking-tight text-white sm:text-[13px] sm:text-white/55">
              {title}
            </span>

            <div className="ml-auto hidden w-12 sm:block" aria-hidden="true" />
          </div>

          {/* Window content */}
          <div className="custom-scrollbar flex-1 overflow-y-auto overflow-x-hidden">
            {children}
          </div>
        </section>
      </div>

      {/* macOS dock */}
      <footer className="pointer-events-none fixed inset-x-0 bottom-2 z-[140] flex justify-center px-2 sm:bottom-3">
        <nav
          aria-label="Portfolio apps and social links"
          className="pointer-events-auto flex items-end gap-1.5 rounded-[22px] border border-white/20 bg-white/[0.14] px-2 py-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-2xl sm:gap-2"
        >
          {DOCK_APPS.map((item) => {
            const active = appId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
                className="group relative flex flex-col items-center outline-none"
              >
                <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-[#2c2c2e]/95 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
                  {item.label}
                </span>
                <span className="block h-[32px] w-[32px] origin-bottom transition-transform duration-200 ease-out group-hover:-translate-y-1.5 group-hover:scale-110 sm:h-12 sm:w-12">
                  <AppIcon appId={item.appId} className="h-full w-full" />
                </span>
                {active && <span className="dock-run-dot" aria-hidden="true" />}
              </Link>
            );
          })}

          <span className="mx-0.5 h-8 w-px shrink-0 self-center bg-white/15 sm:h-10" aria-hidden="true" />

          {DOCK_SOCIALS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="group relative flex flex-col items-center outline-none"
            >
              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-[#2c2c2e]/95 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
                {item.label}
              </span>
              <span className="block h-[32px] w-[32px] origin-bottom transition-transform duration-200 ease-out group-hover:-translate-y-1.5 group-hover:scale-110 sm:h-12 sm:w-12">
                <AppIcon appId={item.appId} className="h-full w-full" />
              </span>
            </a>
          ))}
        </nav>
      </footer>
    </div>
  );
}
