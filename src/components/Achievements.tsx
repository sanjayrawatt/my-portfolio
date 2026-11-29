import { Col, Container, Row } from "react-bootstrap";
import { achievements, type Achievement } from "../data/achievements";
import { Reveal } from "./Reveal";

function AchievementCard({ platform, title, detail, icon, url }: Achievement) {
  const body = (
    <>
      <i className={`bi ${icon} achievement-icon`} aria-hidden="true" />
      <p className="achievement-platform">{platform}</p>
      <h3 className="achievement-title">{title}</h3>
      <p className="achievement-detail">{detail}</p>
    </>
  );

  return url ? (
    <a className="achievement-card spotlight" href={url} target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  ) : (
    <div className="achievement-card spotlight">{body}</div>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className="py-5">
      <Container>
        <Reveal className="projects-panel panel-tight">
          <header className="text-center mb-4">
            <h2 className="projects-heading">Achievements</h2>
            <p className="projects-subheading">Competitive programming and contests.</p>
          </header>
          <Row xs={1} sm={2} lg={4} className="g-3">
            {achievements.map((a) => (
              <Col key={a.platform}>
                <AchievementCard {...a} />
              </Col>
            ))}
          </Row>
        </Reveal>
      </Container>
    </section>
  );
}
