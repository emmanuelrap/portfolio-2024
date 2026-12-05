import { skillGroups } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHeading
          kicker="Stack"
          title="Habilidades"
          description="Las herramientas con las que trabajo día a día y las competencias que aporto a cada equipo."
        />

        <div className="skills">
          {skillGroups.map((group) => (
            <div className="skills__group reveal" key={group.title}>
              <h3 className="skills__title">{group.title}</h3>

              {group.description && (
                <p className="skills__desc">{group.description}</p>
              )}

              {group.kind === "chips" ? (
                <ul className="skills__chips" aria-label={group.title}>
                  {group.items.map((skill) => (
                    <li key={skill.name}>{skill.name}</li>
                  ))}
                </ul>
              ) : (
                <ul className="skills__list" aria-label={group.title}>
                  {group.items.map((skill) => (
                    <li className="skill" key={skill.name}>
                      <span className="skill__name">{skill.name}</span>
                      <span
                        className={`skill__level skill__level--${skill.level.toLowerCase()}`}
                      >
                        {skill.level}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
