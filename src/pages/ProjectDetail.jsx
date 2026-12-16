import { useEffect, useRef } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../data/content";
import { gsap, Flip } from "../animations/gsap";
import Reveal from "../components/Reveal";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  const media = useRef(null);

  useEffect(() => {
    if (!project) return;

    const saved = sessionStorage.getItem("project-flip-state");
    if (
      saved &&
      media.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const source = JSON.parse(saved).rect;
      const target = media.current.getBoundingClientRect();
      const overlay = document.createElement("div");
      overlay.style.cssText = `position:fixed;z-index:9999;pointer-events:none;background-image:linear-gradient(180deg,transparent,rgba(0,0,0,.18)),url("${project.image}");background-size:cover;background-position:center;left:${source.left}px;top:${source.top}px;width:${source.width}px;height:${source.height}px;border-radius:2px`;
      document.body.appendChild(overlay);
      media.current.style.visibility = "hidden";
      gsap.to(overlay, {
        left: target.left,
        top: target.top,
        width: target.width,
        height: target.height,
        duration: 0.85,
        ease: "power3.inOut",
        onComplete: () => {
          overlay.remove();
          if (media.current) media.current.style.visibility = "visible";
        },
      });
      sessionStorage.removeItem("project-flip-state");
    }
  }, [project]);

  if (!project) return <Navigate to="/404" replace />;

  return (
    <main className="detail-page shell">
      <div className="detail-back">
        <Link to="/#work">
          <ArrowLeft size={15} /> BACK TO WORK
        </Link>
        <span className="mono">CASE STUDY / {project.number}</span>
      </div>

      <div className="detail-hero">
        <span className="eyebrow">
          {project.category} · {project.year}
        </span>
        <h1>
          {project.name}
          <em>{project.tagline}</em>
        </h1>
        <p>{project.description}</p>
        <a
          className="text-link detail-project-link"
          href={project.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          VISIT PROJECT <ArrowUpRight size={15} />
        </a>
      </div>

      <div
        ref={media}
        className="detail-image"
        style={{
          backgroundImage: `linear-gradient(180deg,transparent,rgba(0,0,0,.18)),url(${project.image})`,
        }}
      />

      <div className="detail-meta-grid">
        <div>
          <span className="eyebrow">MY ROLE</span>
          <strong>{project.role}</strong>
        </div>
        <div>
          <span className="eyebrow">YEAR</span>
          <strong>{project.year}</strong>
        </div>
        <div>
          <span className="eyebrow">STACK</span>
          <div className="tag-list">
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="case-content">
        <Reveal>
          <section>
            <span className="eyebrow">01 / THE CHALLENGE</span>
            <h2>
              What needed
              <br />
              <em>to change.</em>
            </h2>
            <p>{project.challenge}</p>
          </section>
        </Reveal>
        <Reveal>
          <section>
            <span className="eyebrow">02 / THE APPROACH</span>
            <h2>
              Making it
              <br />
              <em>work.</em>
            </h2>
            <p>{project.approach}</p>
          </section>
        </Reveal>
        <Reveal>
          <section>
            <span className="eyebrow">03 / THE OUTCOME</span>
            <h2>
              What came
              <br />
              <em>to life.</em>
            </h2>
            <p>{project.outcome}</p>
          </section>
        </Reveal>
      </div>

      <div className="detail-next">
        <span className="mono">MORE SELECTED WORK</span>
        <Link
          to={`/work/${projects[(projects.indexOf(project) + 1) % projects.length].slug}`}
        >
          NEXT PROJECT <ArrowUpRight />
        </Link>
      </div>
    </main>
  );
}
