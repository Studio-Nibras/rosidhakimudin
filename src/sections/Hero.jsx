import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import HeroObject from "../components/HeroObject";
import { gsap } from "../animations/gsap";

export default function Hero() {
  const ref = useRef(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-kicker, .hero-title-line, .hero-copy, .hero-bottom", {
        y: 35,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.12,
      });
      gsap.to(".orb-halo", {
        scale: 1.12,
        opacity: 0.55,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: ref },
  );
  return (
    <section className="hero shell" ref={ref} id="top">
      <div className="hero-topline">
        <span className="hero-kicker mono">
          INDEPENDENT DEVELOPER / INDONESIA
        </span>
        <span className="hero-kicker mono">
          AVAILABLE FOR INTERNSHIP OPPORTUNITIES ↗
        </span>
      </div>
      <div className="hero-main">
        <div className="hero-heading">
          <div className="hero-title-line">
            <h1>
              Building digital
              <br />
              <em>products.</em>
            </h1>
          </div>
          <div className="hero-copy">
            <span className="eyebrow">ROSYID / SOFTWARE DEVELOPER</span>
            <p>
              Turning ideas into useful products, thoughtful interfaces, and
              systems that hold up.
            </p>
            <a href="#about" className="text-link">
              MORE ABOUT ME <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <HeroObject />
      </div>
      <div className="hero-bottom">
        <span className="mono">SCROLL TO EXPLORE</span>
        <a href="#about" className="scroll-cue">
          <ArrowDown />
        </a>
        <span className="mono hero-location">
          BASED IN INDONESIA · WORKING EVERYWHERE
        </span>
      </div>
    </section>
  );
}
