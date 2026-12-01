import { links, profile, socials } from "../data/portfolio";
import { useRotatingText } from "../hooks/usePortfolio";

export default function Hero() {
  const role = useRotatingText(profile.roles);

  return (
    <section id="inicio" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="hero__eyebrow">
            <span className="hero__dot" aria-hidden="true" />
            Disponible para nuevos proyectos
          </span>

          <h1 className="hero__title">
            Hola, soy <span>{profile.name}</span>
          </h1>

          <p className="hero__role" aria-live="polite">
            {role}
          </p>

          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#proyectos">
              Ver proyectos
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
            <a
              className="btn btn--ghost"
              href={links.cv}
              download="CV-CarlosZambrano-Fullstack.pdf"
            >
              Descargar CV
              <i className="fa-solid fa-download" aria-hidden="true" />
            </a>
          </div>

          <ul className="socials" aria-label="Redes sociales">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <i className={social.icon} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__media">
          <div className="hero__ring">
            <img
              src="/yo5.webp"
              alt="Retrato de Carlos Zambrano"
              width="420"
              height="420"
              decoding="async"
            />
          </div>

          <div className="hero__badge hero__badge--left">
            <strong>+3 años</strong>
            <span>de experiencia</span>
          </div>
          <div className="hero__badge hero__badge--right">
            <strong>Fullstack</strong>
            <span>Web &amp; Mobile</span>
          </div>
        </div>
      </div>

      <a
        className="hero__scroll"
        href="#sobre-mi"
        aria-label="Ir a la sección Sobre mí"
      >
        <i className="fa-solid fa-chevron-down" aria-hidden="true" />
      </a>
    </section>
  );
}
