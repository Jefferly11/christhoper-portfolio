import { useEffect } from "react";

export function useScrollMotion(paused, refreshKey = "") {
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
    const progressEl = document.querySelector(".scroll-progress-fill");

    if (paused || prefersReduced) {
      if (progressEl) progressEl.style.transform = "scaleX(0)";
      revealEls.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    // 1. Lightweight IntersectionObserver for smooth one-shot scroll reveals
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("is-revealed");
      } else {
        observer.observe(el);
      }
    });

    // 2. Isolated GPU-only progress bar update (zero :root style recalc!)
    let ticking = false;
    const updateProgress = () => {
      if (progressEl) {
        const scrollTop = window.scrollY || 0;
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
        progressEl.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [paused, refreshKey]);
}
