import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <main className="not-found shell">
      <span className="mono">404 / NOT FOUND</span>
      <h1>
        Lost in
        <br />
        <em>the process.</em>
      </h1>
      <Link to="/">BACK TO HOME ↗</Link>
    </main>
  );
}
