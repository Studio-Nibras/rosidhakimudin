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
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GITHUB ↗
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            LINKEDIN ↗
          </a>
        </div>
        <span>DESIGNED WITH INTENTION.</span>
      </div>
    </footer>
  );
}
