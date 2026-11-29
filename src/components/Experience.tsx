import { Container } from "react-bootstrap";
import { education, experience } from "../data/experience";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="experience py-5">
      <Container>
        <Reveal className="projects-panel panel-tight">
          <header className="text-center mb-4">
            <h2 className="projects-heading">Experience</h2>
            <p className="projects-subheading">Where I’ve been building things professionally.</p>
          </header>

          <ol className="timeline">
            {experience.map((job) => (
              <li key={`${job.company}-${job.role}`} className="timeline-item">
                <div className="timeline-head">
                  <div>
                    <h3 className="timeline-role">{job.role}</h3>
                    <p className="timeline-company">
                      {job.company} · {job.location}
                    </p>
                  </div>
                  <span className="timeline-period">
                    <i className="bi bi-calendar3 me-2" aria-hidden="true" />
                    {job.period}
                  </span>
                </div>
                <ul className="timeline-points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {job.stack.length > 0 && (
                  <div className="d-flex flex-wrap">
                    {job.stack.map((tech) => (
                      <span key={tech} className="badge chip-neutral rounded-pill me-2 mb-2">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>

          <h3 className="subsection-heading">Education</h3>
          {education.map((edu) => (
            <div key={edu.school} className="timeline-item education-item">
              <div className="timeline-head mb-0">
                <div>
                  <h4 className="timeline-role">{edu.degree}</h4>
                  <p className="timeline-company">
                    {edu.school} · {edu.score}
                  </p>
                </div>
                <span className="timeline-period">
                  <i className="bi bi-mortarboard me-2" aria-hidden="true" />
                  {edu.period}
                </span>
              </div>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
