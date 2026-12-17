import { ArrowUpRight, ArrowUp } from "lucide-react";
export default function Footer() {
  return (
    <footer className="footer shell">
      <div className="footer-top">
        <span className="mono">HAVE A GOOD ONE.</span>
        <a href="#top" aria-label="Back to top" className="back-top">
          <ArrowUp />
        </a>
      </div>
      <div className="footer-main">
        <h2>
          Let's make
          <br />
          <em>something matter.</em>
        </h2>
        <a className="footer-mail" href="mailto:rosidhakimudin@gmail.com">
          EMAIL ME <ArrowUpRight />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} ROSID HAKIMUDIN</span>
        <div>
          <a
            href="https://github.com/Studio-Nibras"
            target="_blank"
            rel="noreferrer"
          >
            GITHUB ↗
          </a>
          <a
            href="https://www.linkedin.com/in/rosid-hakimudin-213a52329?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
          >
            LINKEDIN ↗
          </a>
        </div>
        <span>DESIGNED WITH INTENTION.</span>
      </div>
    </footer>
  );
}
