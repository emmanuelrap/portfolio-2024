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
            <span key={role} className="hero__role-text">
              {role}
            </span>
          </p>

          <p className="hero__tagline">{profile.tagline}</p>

          <ul className="hero__chips" aria-label="Especialidades">
            <li>Desarrollo web</li>
            <li>Apps móviles</li>
            <li>IA aplicada</li>
            <li>Software a medida</li>
          </ul>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#proyectos">
              Ver proyectos
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
            <a
              className="btn btn--ghost"
              href={links.cv}
              download="CV-AdministradorPlataformas-CarlosZambrano.pdf"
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
            <strong>+4 años</strong>
            <span>de experiencia</span>
          </div>
          <div className="hero__badge hero__badge--right">
            <strong>Fullstack</strong>
            <span>Web · Apps · IA</span>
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
