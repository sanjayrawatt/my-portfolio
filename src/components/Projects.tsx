import { Badge, Button, Card, Col, Container, Row } from "react-bootstrap";
import { projects, type Project } from "../data/projects";
import { site } from "../data/site";
import { Reveal } from "./Reveal";
import "./Projects.cards.css";

function ProjectItem({ title, date, summary, tags, stack, code, live }: Project) {
  return (
    <Card className="h-100 shadow-sm border-0 project-card spotlight">
      <Card.Body>
        <div className="d-flex align-items-center gap-2 text-muted mb-2">
          <i className="bi bi-calendar3" aria-hidden="true" />
          <small>{date}</small>
        </div>

        <div className="mb-2">
          {tags.map((t) => (
            <Badge key={t} bg="secondary" pill className="me-2 mb-2 pill-neutral tag-colored" data-label={t}>
              {t}
            </Badge>
          ))}
        </div>

        <Card.Title as="h3" className="h5 fw-semibold">
          {title}
        </Card.Title>
        <Card.Text className="text-body-secondary">{summary}</Card.Text>

        <div className="d-flex flex-wrap my-2">
          {stack.map((s) => (
            <span key={s} className="badge chip-neutral rounded-pill me-2 mb-2">
              {s}
            </span>
          ))}
        </div>
      </Card.Body>

      <Card.Footer className="bg-transparent border-0 pt-0 d-flex gap-2">
        <Button
          variant="outline-light"
          size="sm"
          className="rounded-pill px-3"
          href={code}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title} source code`}
        >
          <i className="bi bi-code-slash me-2" aria-hidden="true" />
          Code
        </Button>
        {live && (
          <Button
            variant="outline-success"
            size="sm"
            className="rounded-pill px-3"
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} live demo`}
          >
            <i className="bi bi-box-arrow-up-right me-2" aria-hidden="true" />
            Live
          </Button>
        )}
      </Card.Footer>
    </Card>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-5">
      <Container>
        <Reveal>
          <div className="projects-panel panel-tight mb-5">
            <header className="text-center mb-3">
              <h2 className="projects-heading">Featured Projects</h2>
              <p className="projects-subheading">Selected full-stack and AI projects.</p>
            </header>
            <Row xs={1} md={2} lg={3} className="g-4">
              {featured.map((p) => (
                <Col key={p.title}>
                  <ProjectItem {...p} />
                </Col>
              ))}
            </Row>
          </div>

          <div className="projects-panel panel-tight">
            <header className="text-center mb-3">
              <h2 className="projects-heading">More Projects</h2>
            </header>
            <Row xs={1} md={2} lg={3} className="g-4">
              {more.map((p) => (
                <Col key={p.title}>
                  <ProjectItem {...p} />
                </Col>
              ))}
            </Row>
          </div>

          <div className="cta-bar">
            <span className="cta-bar-text">Want to see all of my projects?</span>
            <a className="cta-outline cta-lg" href={site.links.githubRepos} target="_blank" rel="noopener noreferrer">
              <i className="bi bi-grid-3x3-gap me-2" aria-hidden="true" />
              All Projects
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
