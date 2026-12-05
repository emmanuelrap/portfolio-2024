/**
 * Fondo de partículas propio, sin dependencias externas.
 *
 * Dibuja puntos teal conectados por líneas suaves y reacciona al puntero.
 * Es decorativo: si el canvas no está disponible o el usuario prefiere
 * menos movimiento, no se inicializa y la página sigue funcionando igual.
 */

const CONFIG = {
  desktopCount: 55,
  mobileCount: 28,
  maxDistance: 160,
  speed: 0.45,
  linkOpacity: 0.22,
  pointerRadius: 140,
  color: "28, 182, 152",
};

let started = false;

function createParticle(width, height) {
  const angle = Math.random() * Math.PI * 2;
  const speed = CONFIG.speed * (0.4 + Math.random() * 0.6);

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius: 1.1 + Math.random() * 1.6,
    alpha: 0.22 + Math.random() * 0.28,
  };
}

export function initParticles() {
  if (started) return () => {};

  const container = document.getElementById("particles-js");
  if (!container) return () => {};

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return () => {};

  const canvas = document.createElement("canvas");
  canvas.className = "background__canvas";
  canvas.setAttribute("aria-hidden", "true");
  container.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return () => {};
  }

  started = true;

  let width = 0;
  let height = 0;
  let frame = 0;
  let particles = [];
  const pointer = { x: 0, y: 0, active: false };

  const targetCount = () =>
    window.innerWidth <= 640 ? CONFIG.mobileCount : CONFIG.desktopCount;

  const resize = () => {
    const rect = container.getBoundingClientRect();
    width = rect.width || window.innerWidth;
    height = rect.height || window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const target = targetCount();
    while (particles.length < target) {
      particles.push(createParticle(width, height));
    }
    if (particles.length > target) particles.length = target;
  };

  const onPointerMove = (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  };

  const onPointerLeave = () => {
    pointer.active = false;
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -20) p.x = width + 20;
      else if (p.x > width + 20) p.x = -20;
      if (p.y < -20) p.y = height + 20;
      else if (p.y > height + 20) p.y = -20;

      if (pointer.active) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distance = Math.hypot(dx, dy);

        if (distance < CONFIG.pointerRadius && distance > 0) {
          const force =
            ((CONFIG.pointerRadius - distance) / CONFIG.pointerRadius) * 1.6;
          p.x += (dx / distance) * force;
          p.y += (dy / distance) * force;
        }
      }
    }

    for (let i = 0; i < particles.length; i += 1) {
      const a = particles[i];

      for (let j = i + 1; j < particles.length; j += 1) {
        const b = particles[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);

        if (distance < CONFIG.maxDistance) {
          const alpha = (1 - distance / CONFIG.maxDistance) * CONFIG.linkOpacity;
          ctx.strokeStyle = `rgba(${CONFIG.color}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${CONFIG.color}, ${p.alpha})`;
      ctx.fill();
    }

    frame = window.requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerleave", onPointerLeave, { passive: true });
  frame = window.requestAnimationFrame(draw);

  return () => {
    started = false;
    window.cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerleave", onPointerLeave);
    canvas.remove();
  };
}
