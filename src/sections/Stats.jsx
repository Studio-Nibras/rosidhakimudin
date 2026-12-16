import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../animations/gsap";
const stats = [
  { value: 6, label: "PROJECT ARCHIVE", suffix: "+" },
  { value: 10, label: "LEADERSHIP ROLES", suffix: "" },
  { value: 8, label: "TOOLS & TECHNOLOGIES", suffix: "+" },
];
export default function Stats() {
  const ref = useRef(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      ref.current.querySelectorAll("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const state = { value: 0 };
        gsap.to(state, {
          value: target,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => (el.textContent = Math.round(state.value)),
        });
      });
    },
    { scope: ref },
  );
  return (
    <section className="stats-section shell section-pad" ref={ref}>
      <div className="section-head">
        <span className="eyebrow">03 / IN NUMBERS</span>
        <span className="mono">A SMALL SNAPSHOT</span>
      </div>
      <div className="stats-grid">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-number">
              <span data-count={s.value}>0</span>
              {s.suffix}
            </div>
            <span className="mono">{s.label}</span>
          </div>
        ))}
      </div>
      <p className="stats-note">
        A snapshot of selected work and experience. Not a measure of what comes
        next.
      </p>
    </section>
  );
}
