import Link from "next/link";
import type { ReactNode } from "react";

export function SectionLabel({
  children,
  id,
  className = "",
}: {
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`mb-2 px-1 text-[11.5px] font-semibold uppercase tracking-wide text-white/45 ${className}`}
    >
      {children}
    </h2>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[10px] border border-white/[0.07] bg-white/[0.07] ${className}`}
    >
      {children}
    </div>
  );
}

export function Chip({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-[5px] border border-white/[0.07] bg-white/[0.06] px-2.5 py-1 text-[12px] font-medium text-white/75 ${className}`}
    >
      {children}
    </span>
  );
}

const BTN_BASE =
  "inline-flex items-center justify-center gap-1.5 rounded-[6px] px-3.5 py-[7px] text-[13px] font-medium transition-colors active:scale-[0.98]";
const BTN_ACCENT = "bg-[#0A84FF] text-white shadow-sm hover:bg-[#0a78e8]";
const BTN_SECONDARY =
  "border border-white/10 bg-white/[0.08] text-white/85 hover:bg-white/[0.12] hover:text-white";

export function ActionLink({
  href,
  children,
  variant = "secondary",
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "accent" | "secondary";
  external?: boolean;
  className?: string;
}) {
  const cls = `${BTN_BASE} ${variant === "accent" ? BTN_ACCENT : BTN_SECONDARY} ${className}`;
  const isExternalUrl = external || /^https?:\/\//.test(href);

  if (isExternalUrl) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
      >
        {children}
      </a>
    );
  }

  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
