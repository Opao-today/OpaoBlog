import { useEffect, useState } from "react";
import { navigate } from "astro:transitions/client";
import { GlassTabs } from "@/components/liquid-glass";

type NavLink = { href: string; label: string; active: boolean };

const norm = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);
/** Routes that belong to the blog section even though they don't sit under /blog. */
const BLOG_ROUTES = ["/blog", "/posts", "/archives", "/search", "/tags"];

const pick = (links: NavLink[]) => {
  const path = norm(location.pathname);
  const direct = links.find(l => {
    const href = norm(l.href);
    return href !== "/" && (path === href || path.startsWith(href + "/"));
  });
  if (direct) return direct.href;
  const portal = links.find(l => norm(l.href) === "/");
  const blog = links.find(l => norm(l.href) === "/blog");
  const inBlog = BLOG_ROUTES.some(r => path === r || path.startsWith(r + "/"));
  if (inBlog && blog) return blog.href;
  return portal ? portal.href : null;
};

export default function NavTabs({ links, label }: { links: NavLink[]; label: string }) {
  const [value, setValue] = useState<string | null>(() => {
    const picked = links.find(l => l.active)?.href;
    if (picked || typeof location === "undefined") return picked ?? null;
    return pick(links);
  });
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