"use client";

import { useEffect } from "react";

/** Closes the mobile <details> menu after a link inside it is tapped. The menu still works without JS. */
export function CloseMenuOnNavigate({ id }: { id: string }) {
  useEffect(() => {
    const menu = document.getElementById(id) as HTMLDetailsElement | null;
    if (!menu) return;
    const close = (e: Event) => {
      if ((e.target as HTMLElement).closest("a")) menu.open = false;
    };
    menu.addEventListener("click", close);
    return () => menu.removeEventListener("click", close);
  }, [id]);
  return null;
}
