import { useMemo, useState } from "react";
import { projects } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const ALL = "Todos";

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
          description="Una selección de aplicaciones web y móviles que he diseñado y desarrollado."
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
            <a
              key={project.title}
              className="project"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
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
                <span className="project__link">
                  Ver proyecto
                  <i
                    className="fa-solid fa-arrow-up-right-from-square"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
