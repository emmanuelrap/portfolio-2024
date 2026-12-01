import { about, links, profile } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="sobre-mi" className="section">
      <div className="container">
        <SectionHeading
          kicker="Conóceme"
          title="Sobre mí"
          description="Desarrollador web fullstack especializado en apps, IA y software a medida: entiendo el problema, diseño la solución y la dejo funcionando en producción."
        />

        <div className="about">
          <div className="about__text reveal">
            {about.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <div className="about__actions">
              <a
                className="btn btn--primary"
                href={links.cv}
                download="CV-AdministradorPlataformas-CarlosZambrano.pdf"
              >
                Descargar CV
                <i className="fa-solid fa-download" aria-hidden="true" />
              </a>
              <a
                className="btn btn--ghost"
                href={links.certificates}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver certificados
                <i
                  className="fa-solid fa-arrow-up-right-from-square"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="about__card reveal">
            <h3 className="about__card-title">Datos personales</h3>
            <dl className="facts">
              {about.facts.map((fact) => (
                <div className="facts__row" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>
                    {fact.href ? (
                      <a href={fact.href}>{fact.value}</a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="about__location">
              <i className="fa-solid fa-location-dot" aria-hidden="true" />
              {profile.location}
            </p>
          </div>
        </div>

        <div className="services reveal">
          <h3 className="services__title">¿Qué sé hacer?</h3>
          <ul className="services__grid">
            {about.services.map((service) => (
              <li className="service" key={service.label}>
                <i className={service.icon} aria-hidden="true" />
                <span>{service.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
