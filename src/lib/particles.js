/**
 * Inicializa el fondo de partículas de forma discreta.
 * Devuelve una función de limpieza para React.
 */
export function initParticles() {
  const container = document.getElementById("particles-js");

  if (!container || typeof window.particlesJS !== "function") return () => {};

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const smallScreen = window.matchMedia("(max-width: 640px)").matches;

  if (reduced) return () => {};

  window.particlesJS("particles-js", {
    particles: {
      number: { value: smallScreen ? 28 : 55, density: { enable: true, value_area: 1000 } },
      color: { value: "#1cb698" },
      shape: { type: "circle" },
      opacity: {
        value: 0.35,
        random: true,
        anim: { enable: false },
      },
      size: {
        value: 2.4,
        random: true,
        anim: { enable: false },
      },
      line_linked: {
        enable: true,
        distance: 160,
        color: "#1cb698",
        opacity: 0.18,
        width: 1,
      },
      move: {
        enable: !smallScreen,
        speed: 1.2,
        direction: "none",
        random: false,
        straight: false,
        out_mode: "out",
        bounce: false,
      },
    },
    interactivity: {
      detect_on: "window",
      events: {
        onhover: { enable: !smallScreen, mode: "repulse" },
        onclick: { enable: !smallScreen, mode: "push" },
        resize: true,
      },
      modes: {
        repulse: { distance: 140, duration: 0.4 },
        push: { particles_nb: 3 },
      },
    },
    retina_detect: true,
  });

  return () => {
    if (Array.isArray(window.pJSDom)) {
      window.pJSDom.forEach((item) => item?.pJS?.fn?.vendors?.destroypJS?.());
      window.pJSDom = [];
    }
    container.innerHTML = "";
  };
}
