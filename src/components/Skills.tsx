import { Container } from "react-bootstrap";
import { skillGroups, skills } from "../data/skills";

export function Skills() {
  return (
    <section className="skill" id="skills">
      <Container>
        <div className="skill-bx">
          <h2>Skills</h2>
          <p>
            I build scalable backends and full-stack apps — microservices, real-time systems and fast database queries.
          </p>

          <div className="scrolling-wrapper" aria-hidden="true">
            <div className="scrolling-track">
              {[...skills, ...skills].map((s, i) => (
                <div className="scrolling-item" key={`${s.name}-${i}`}>
                  <img src={s.logo} alt="" width={100} height={100} loading="lazy" />
                  <p className="skill-label">{s.name}</p>
                </div>
              ))}
            </div>
          </div>

          <dl className="skill-groups">
            {skillGroups.map((group) => (
              <div key={group.title} className="skill-group">
                <dt>{group.title}</dt>
                <dd>
                  {group.items.map((item) => (
                    <span key={item} className="badge chip-neutral rounded-pill">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
