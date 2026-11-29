import { Col, Container, Row } from "react-bootstrap";
import { useTypewriter } from "../hooks/useTypewriter";
import { HeroStats } from "./HeroStats";
import { SocialIcons } from "./SocialIcons";

const roles = ["Software Engineer", "Full Stack Developer", "LeetCode Guardian"] as const;

export function Banner() {
  const text = useTypewriter(roles);

  return (
    <section className="banner" id="home">
      <Container>
        <Row className="align-items-center gy-5">
          <Col xs={12} lg={7} className="hero-in">
            <span className="tagline">SDE-1 @ RxMen</span>
            <h1>
              Hi! I’m Sanjay{" "}
              <span className="txt-rotate" aria-hidden="true">
                {roles.map((role) => (
                  <span key={role} className="txt-sizer">
                    {role}
                  </span>
                ))}
                <span className="wrap">{text}</span>
              </span>
              <span className="visually-hidden">, {roles.join(", ")}</span>
            </h1>
            <p>
              Software Engineer with production experience building scalable systems and full-stack applications using
              Node.js, NestJS, Angular, React, MySQL, Redis and Docker.
            </p>
            <p>
              LeetCode Guardian (Top 1.3%), with a focus on real-time systems (Socket.io), database query optimization
              and microservices.
            </p>
            <SocialIcons items={["linkedin", "github", "leetcode", "email"]} />
            <a href="#connect" className="banner-cta">
              <span>Let’s Connect</span> <i className="bi bi-arrow-right-circle" aria-hidden="true" />
            </a>
          </Col>
          <Col xs={12} lg={5}>
            <HeroStats />
          </Col>
        </Row>
      </Container>
    </section>
  );
}
