import { useEffect } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import { useScrollReveal } from "./hooks/usePortfolio";
import { initParticles } from "./lib/particles";

export default function App() {
  useScrollReveal();

  useEffect(() => {
    initParticles();
  }, []);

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

      <Navbar />

      <main id="contenido">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
