import { useEffect, useState } from "react";
import { navigate } from "astro:transitions/client";
import { GlassTabs } from "@/components/liquid-glass";

type NavLink = { href: string; label: string; active: boolean };

const norm = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);
const pick = (links: NavLink[]) => {
  const path = norm(location.pathname);
  const hit = links.find(l => path === norm(l.href) || path.startsWith(norm(l.href) + "/"));
  return hit ? hit.href : null;
};

export default function NavTabs({ links, label }: { links: NavLink[]; label: string }) {
  const [value, setValue] = useState<string | null>(links.find(l => l.active)?.href ?? null);
  useEffect(() => {
    const sync = () => setValue(pick(links));
    sync();
    document.addEventListener("astro:page-load", sync);
    return () => document.removeEventListener("astro:page-load", sync);
  }, [links]);
  return (
    <GlassTabs
      aria-label={label}
      size="sm"
      value={value}
      onValueChange={href => {
        setValue(href);
        if (norm(location.pathname) !== norm(href)) navigate(href);
      }}
      options={links.map(l => ({ value: l.href, label: l.label }))}
    />
  );
}