import { useMemo, useState } from "react";
import { projects } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const ALL = "Todos";

function projectClassName(project) {
  return [
    "project",
    project.featured ? "project--featured" : "",
    project.portrait ? "project--portrait" : "",
    project.url ? "" : "project--static",
  ]
    .filter(Boolean)
    .join(" ");
}

function ProjectCard({ project }) {
  const Wrapper = project.url ? "a" : "article";
  const linkProps = project.url
    ? { href: project.url, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper className={projectClassName(project)} {...linkProps}>
      <div className="project__media">
        <img
          src={project.image}
          alt={project.alt}
          loading="lazy"
          decoding="async"
          width="640"
          height="400"
        />
        <span className="project__tag">{project.category}</span>
      </div>
      <div className="project__body">
        <h3 className="project__title">{project.title}</h3>
        <p className="project__text">{project.description}</p>

        {project.highlight && (
          <p className="project__highlight">
            <i className="fa-solid fa-bolt" aria-hidden="true" />
            <span>{project.highlight}</span>
          </p>
        )}

        {project.tags?.length > 0 && (
          <ul className="project__tags" aria-label="Tecnologías">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}

        {project.url && (
          <span className="project__link">
            {project.linkLabel ?? "Ver proyecto"}
            <i
              className="fa-solid fa-arrow-up-right-from-square"
              aria-hidden="true"
            />
          </span>
        )}
      </div>
    </Wrapper>
  );
}

export default function Projects() {
  const categories = useMemo(
    () => [ALL, ...new Set(projects.map((project) => project.category))],
    [],
  );
  const [filter, setFilter] = useState(ALL);

  const visibleProjects = useMemo(
    () =>
      filter === ALL
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );

  return (
    <section id="proyectos" className="section section--alt">
      <div className="container">
        <SectionHeading
          kicker="Portfolio"
          title="Proyectos"
          description="Proyectos reales que resuelven problemas de negocio: tiendas, sistemas, apps y herramientas 3D."
        />

        <div className="filters reveal" aria-label="Filtrar proyectos">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              className={`filters__btn ${filter === category ? "is-active" : ""}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div className="projects__cta reveal">
          <div>
            <h3>¿Tu proyecto podría ser el siguiente?</h3>
            <p>
              Desarrollo web, apps móviles, sistemas a medida e integración de
              IA. Cuéntame qué necesitas y te propongo una solución.
            </p>
          </div>
          <a className="btn btn--primary" href="#contacto">
            Hablemos de tu proyecto
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
