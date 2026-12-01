/**
 * Inicializa el fondo de partículas de forma discreta.
 *
 * Se ejecuta una sola vez por documento: StrictMode monta los efectos dos
 * veces en desarrollo y volver a crear el canvas duplicaría las partículas.
 * Cualquier fallo del efecto es decorativo, así que nunca debe tumbar la app.
 */
let started = false;

const CONFIG = {
  particles: {
    number: { value: 55, density: { enable: true, value_area: 1000 } },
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
      enable: true,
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
      onhover: { enable: true, mode: "repulse" },
      onclick: { enable: true, mode: "push" },
      resize: true,
    },
    modes: {
      repulse: { distance: 140, duration: 0.4 },
      push: { particles_nb: 3 },
    },
  },
  retina_detect: true,
};

export function initParticles() {
  if (started) return;

  const container = document.getElementById("particles-js");
  if (!container || typeof window.particlesJS !== "function") return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const smallScreen = window.matchMedia("(max-width: 640px)").matches;
  const config = {
    ...CONFIG,
    particles: {
      ...CONFIG.particles,
      number: {
        ...CONFIG.particles.number,
        value: smallScreen ? 28 : CONFIG.particles.number.value,
      },
      move: { ...CONFIG.particles.move, enable: !smallScreen },
    },
    interactivity: {
      ...CONFIG.interactivity,
      events: {
        ...CONFIG.interactivity.events,
        onhover: {
          ...CONFIG.interactivity.events.onhover,
          enable: !smallScreen,
        },
        onclick: {
          ...CONFIG.interactivity.events.onclick,
          enable: !smallScreen,
        },
      },
    },
  };

  started = true;

  try {
    window.particlesJS("particles-js", config);
  } catch (error) {
    started = false;
    container.innerHTML = "";
    console.warn("No se pudo inicializar el fondo de partículas:", error);
  }
}
