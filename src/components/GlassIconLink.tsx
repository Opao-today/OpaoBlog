import type { ReactElement } from "react";

const CLS = "inline-grid size-8 place-items-center rounded-md text-neutral-700 dark:text-white/80 no-underline transition-colors duration-150 hover:bg-black/[.06] active:bg-black/10 dark:hover:bg-white/[.08] dark:active:bg-white/[.12] [&_svg]:size-[18px]";

const ICONS: Record<string, ReactElement> = {
  home: <path d="M3 10.5 12 3l9 7.5M5 9v11h5v-6h4v6h5V9" />,
  rss: <><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" /><circle cx="5" cy="19" r="1" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
};

export default function GlassIconLink({ href, label, icon }: { href: string; label: string; icon: "home" | "rss" | "search" }) {
  return (
    <a href={href} aria-label={label} title={label} className={CLS}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{ICONS[icon]}</svg>
    </a>
  );
}