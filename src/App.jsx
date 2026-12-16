import { useLayoutEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ScrollTrigger } from "./animations/gsap";
import useLenis from "./hooks/useLenis";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";
import "./styles/global.css";

function ScrollReset({ lenisRef }) {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    let timeoutId;

    if (hash) {
      timeoutId = window.setTimeout(
        () => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }),
        80,
      );
    } else if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    ScrollTrigger.refresh();
    return () => window.clearTimeout(timeoutId);
  }, [pathname, hash, lenisRef]);

  return null;
}

function Shell() {
  const lenisRef = useLenis();

  return (
    <>
      <ScrollReset lenisRef={lenisRef} />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:slug" element={<ProjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
