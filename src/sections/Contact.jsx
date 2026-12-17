import { ArrowUpRight } from "lucide-react";
import Reveal from "../components/Reveal";
export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="shell contact-inner">
        <div className="section-head">
          <span className="eyebrow">06 / THE NEXT THING</span>
          <span className="mono">OPEN TO INTERNSHIP & COLLABORATION</span>
        </div>
        <Reveal>
          <h2>
            Have a good
            <br />
            <em>problem to solve?</em>
          </h2>
        </Reveal>
        <div className="contact-actions">
          <a className="contact-button" href="mailto:rosidhakimudin@gmail.com">
            EMAIL ME <ArrowUpRight />
          </a>
          <a
            className="contact-button"
            href="https://wa.me/6281918438674"
            target="_blank"
            rel="noreferrer"
          >
            WA ME <ArrowUpRight />
          </a>
        </div>
        <p>
          I'm always interested in thoughtful teams, meaningful products, and
          opportunities to grow as an engineer.
        </p>
      </div>
    </section>
  );
}
