import { useCallback, useEffect, useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import DesignLab from "./components/DesignLab";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import { LegacyViewer } from "./components/VersionToggle";
import { useScrollReveal } from "./hooks/usePortfolio";
import { initParticles } from "./lib/particles";

const LEGACY_HASH = "#v2024";

const readLegacyHash = () =>
  typeof window !== "undefined" && window.location.hash === LEGACY_HASH;

export default function App() {
  const [showLegacy, setShowLegacy] = useState(readLegacyHash);

  useScrollReveal();

  useEffect(() => {
    const cleanup = initParticles();
    return cleanup;
  }, []);

  useEffect(() => {
    const { pathname, search } = window.location;
    if (showLegacy) {
      window.history.replaceState(null, "", `${pathname}${search}${LEGACY_HASH}`);
    } else if (window.location.hash === LEGACY_HASH) {
      window.history.replaceState(null, "", `${pathname}${search}`);
    }
  }, [showLegacy]);

  useEffect(() => {
    const onHashChange = () => setShowLegacy(window.location.hash === LEGACY_HASH);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const closeLegacy = useCallback(() => setShowLegacy(false), []);

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <div className="background" aria-hidden="true">
        <div id="particles-js" className="background__particles" />
        <div className="background__glow background__glow--one" />
        <div className="background__glow background__glow--two" />
      </div>

      <Navbar
        onShowLegacy={() => setShowLegacy(true)}
        onShowCurrent={closeLegacy}
        legacyOpen={showLegacy}
      />

      <main id="contenido">
        <Hero />
        <About />
        <Skills />
        <DesignLab />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />

      {showLegacy && <LegacyViewer onClose={closeLegacy} />}
    </>
  );
}
