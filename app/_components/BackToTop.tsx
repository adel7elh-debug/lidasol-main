"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronUp } from "lucide-react";
import styles from "./BackToTop.module.css";

export function BackToTop() {
  const pathname = usePathname();
  // Keep floating actions clear of inputs and interactive examples.
  useEffect(() => {
    const targets = document.querySelectorAll("form.lead-form, #simulations, #diagnostic-180, #priorites, [data-interactive-board]");
    if (!targets.length || !("IntersectionObserver" in window)) return;
    const active = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.add(entry.target);
        else active.delete(entry.target);
      }
      document.body.classList.toggle("nv-interacting", active.size > 0);
    });
    targets.forEach(target => observer.observe(target));
    return () => {
      observer.disconnect();
      document.body.classList.remove("nv-interacting");
    };
  }, [pathname]);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      setVisible(window.scrollY > 320);
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  function scrollToTop() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  }

  if (!visible) return null;

  return (
    <button type="button" className={styles.button} onClick={scrollToTop} aria-label="Revenir en haut de la page" title="Revenir en haut de la page">
      <ChevronUp size={24} aria-hidden="true" />
    </button>
  );
}
