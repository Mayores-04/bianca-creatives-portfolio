"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navigation() {
  const path = usePathname() ?? "/";
  const [theme, setTheme] = useState<string | null>(null);

  useEffect(() => {
    function readTheme() {
      const t = document.documentElement.dataset.nav ?? null;
      setTheme(t);
    }

    readTheme();

    const obs = new MutationObserver(() => readTheme());
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-nav"],
    });
    return () => obs.disconnect();
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-6 right-6 z-50">
      <div
        className={
          "flex items-center gap-3 rounded-full px-3 py-2 transition-all " +
          (theme === "on-white"
            ? "bg-white/90 text-[#942446] ring-1 ring-black/10"
            : "bg-white/6 backdrop-blur-md text-white ring-1 ring-white/10")
        }
      >
        {links.map((link) => {
          const active = path === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={
                "uppercase font-extrabold tracking-wider text-sm lg:text-base transition-colors " +
                (theme === "on-white"
                  ? active
                    ? "text-[#942446]"
                    : "text-[#6b2740] hover:text-[#942446]"
                  : active
                    ? "text-white"
                    : "text-white/80 hover:text-white")
              }
              aria-current={active ? "page" : undefined}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
