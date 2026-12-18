"use client";
import { useEffect } from "react";

const REVEAL_SELECTOR = [
  ".eyebrow", "h1", "h2", "h3", "p", "img",
  ".hero-actions", ".hero-logo", ".about-mark", ".check-list li", ".text-link",
  ".stat", ".programme-card", ".career-card", ".contact-card", ".week-item",
  ".price-box", ".quiz-box", ".tool-panel", ".tool-chips", ".faq-list > *",
  ".outcome-list li", ".testimonial-carousel", ".cohort-strip .button",
].join(",");

const STAGGER_MS = 90;
const MAX_STAGGER_MS = 450;

export function ScrollReveal() {
  useEffect(() => {
    const root = document.querySelector("main");
    if (!root || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets: HTMLElement[] = [];
    root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => {
      if (el.closest("[data-reveal]")) return;
      el.dataset.reveal = "";
      targets.push(el);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        let batchIndex = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.style.transitionDelay = `${Math.min(batchIndex * STAGGER_MS, MAX_STAGGER_MS)}ms`;
          el.dataset.revealed = "";
          batchIndex += 1;
          observer.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      targets.forEach((el) => {
        delete el.dataset.reveal;
        delete el.dataset.revealed;
        el.style.transitionDelay = "";
      });
    };
  }, []);

  return null;
}
