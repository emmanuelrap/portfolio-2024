import { useState } from "react";
import SectionHeading from "./SectionHeading";

const LAB_URL = "https://reparapp-772.netlify.app/diseno/";
const APP_URL = "https://reparapp-772.netlify.app/";

const steps = [
  {
    number: "01",
    title: "Explorar",
    text: "Cuatro paletas, dos apariencias y dos navegaciones sobre las mismas pantallas. Ninguna decisión se toma viendo una sola vista.",
  },
  {
    number: "02",
    title: "Probar",
    text: "El prototipo se navega de verdad: se filtran trabajos, se abre un detalle y se registra un pago. La sensación se valida tocando.",
  },
  {
    number: "03",
    title: "Medir y decidir",
    text: "Cada combinación calcula su contraste WCAG en vivo y se puede guardar como favorita. La elegida se exporta como tokens para la app.",
  },
];

const stats = [
  { value: "4", label: "temas" },
  { value: "2", label: "apariencias" },
  { value: "6", label: "estados" },
  { value: "AA", label: "contraste" },
];

export default function DesignLab() {
  const [live, setLive] = useState(false);

  return (
    <section id="diseno" className="section section--lab">
      <div className="container">
        <SectionHeading
          kicker="Método"
          title="Diseño antes de codificar"
          description="Antes de escribir la primera pantalla exploro direcciones visuales, las pruebo como usuario y mido su accesibilidad. Así el diseño se decide con criterios y no con corazonadas."
        />

        <div className="lab reveal">
          <div className="lab__intro">
            <span className="lab__eyebrow">Reparapp · sistema visual</span>
            <h3 className="lab__title">Cuatro direcciones, una decisión medida.</h3>
            <p className="lab__text">
              Este laboratorio es la herramienta con la que elegí el rediseño
              de Reparapp. Cambia el tema, el modo, la densidad, la navegación y
              el color de los estados; la app de la derecha responde completa y
              el contraste se recalcula al instante.
            </p>

            <ol className="lab__steps">
              {steps.map((step) => (
                <li key={step.number}>
                  <span className="lab__step-number">{step.number}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="lab__actions">
              <a
                className="btn btn--primary"
                href={LAB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir laboratorio
                <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setLive((current) => !current)}
                aria-expanded={live}
                aria-controls="lab-en-vivo"
              >
                {live ? "Cerrar prueba" : "Probar aquí mismo"}
                <i
                  className={`fa-solid ${live ? "fa-xmark" : "fa-eye"}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <p className="lab__meta">
              HTML, CSS y JavaScript sin dependencias · contraste WCAG 2.1 en
              vivo · tokens exportables ·{" "}
              <a href={APP_URL} target="_blank" rel="noopener noreferrer">
                ver la app publicada
              </a>
            </p>
          </div>

          <div className="lab__visual">
            <a
              className="lab__shot"
              href={LAB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir el laboratorio de diseño de Reparapp"
            >
              <img
                src="/images/reparapp-lab.webp"
                alt="Laboratorio de diseño de Reparapp: vista previa de la app junto a controles de tema y contraste"
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
              />
              <span className="lab__badge">
                <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
                Prototipo interactivo
              </span>
            </a>

            <dl className="lab__stats">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {live && (
          <div className="lab__live" id="lab-en-vivo">
            <div className="lab__live-bar">
              <span>
                <i className="fa-solid fa-circle" aria-hidden="true" />
                Vista en vivo · puedes interactuar
              </span>
              <a href={LAB_URL} target="_blank" rel="noopener noreferrer">
                Abrir en pestaña nueva
                <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
              </a>
            </div>
            <iframe
              src={LAB_URL}
              title="Laboratorio interactivo de diseño de Reparapp"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </section>
  );
}
