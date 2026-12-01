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

              {group.items.map((skill) => (
                <div className="skill" key={skill.name}>
                  <div className="skill__head">
                    <span className="skill__name">{skill.name}</span>
                    <span className="skill__value">{skill.level}%</span>
                  </div>
                  <div
                    className="skill__track"
                    role="progressbar"
                    aria-label={skill.name}
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <span
                      className="skill__fill"
                      style={{ "--level": `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
