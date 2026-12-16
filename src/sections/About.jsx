import Reveal from "../components/Reveal";
export default function About() {
  return (
    <section className="about-section shell section-pad" id="about">
      <div className="section-head">
        <span className="eyebrow">01 / THE PERSON</span>
        <span className="mono">A BIT OF CONTEXT</span>
      </div>
      <div className="about-grid">
        <Reveal>
          <h2 className="section-title">
            Curious by nature.
            <br />
            <em>Developer by choice.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="about-copy">
            <p className="lead">
              I enjoy turning ideas into useful digital products — and
              understanding the systems that make them work.
            </p>
            <p>
              My work moves between frontend interfaces, backend logic,
              databases, and deployment. I like learning by building, solving
              practical problems, and exploring tools beyond the stack I already
              know.
            </p>
            <p>
              Currently expanding my engineering perspective through Go,
              infrastructure, and better software architecture.
            </p>
            <span className="signature">— Rosid</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
