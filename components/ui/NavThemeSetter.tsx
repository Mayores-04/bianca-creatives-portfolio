"use client";

import { useEffect } from "react";

export default function NavThemeSetter({ theme }: { theme: string }) {
  useEffect(() => {
    const prev = document.documentElement.getAttribute("data-nav");
    document.documentElement.setAttribute("data-nav", theme);
    return () => {
      if (prev === null) document.documentElement.removeAttribute("data-nav");
      else document.documentElement.setAttribute("data-nav", prev);
    };
  }, [theme]);

  return null;
}
