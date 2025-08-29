"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation"; // ✅ detect route changes

export default function RevealScript() {
  const pathname = usePathname();

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("active"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("active");
            io.unobserve(e.target); // animate only once
          }
        });
      },
      { threshold: 0.2 }
    );

    els.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [pathname]); // ✅ re-run every time route changes

  return null;
}
