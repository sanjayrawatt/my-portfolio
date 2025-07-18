// PROJECTS.JSX - PROJECT SHOWCASE SECTION

import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";

import uniSystem from "../assets/img/university-system.png";
import youtubeClone from "../assets/img/youtube-clone.png";
import amazonClone from "../assets/img/amazon-clone.png";
import faceAttendance from "../assets/img/face-attendance.png";
import portfolio from "../assets/img/portfolio-website.png";
import colorSharp2 from "../assets/img/color-sharp2.png";

import "animate.css";
import TrackVisibility from "react-on-screen";

export const Projects = () => {
  const projects = [
    {
      title: "University Management System",
      description: "Core Java + MySQL based ERP for universities.",
      imgUrl: uniSystem,
    },
    {
      title: "YouTube UI Clone",
      description: "Frontend clone of YouTube using React.js & YouTube API.",
      imgUrl: youtubeClone,
    },
    {
      title: "Amazon Clone",
      description: "MERN stack powered eCommerce clone with cart & auth.",
      imgUrl: amazonClone,
    },
    {
      title: "Face Attendance System",
      description: "Python, OpenCV – Face recognition based attendance.",
      imgUrl: faceAttendance,
    },
    {
      title: "Portfolio Website",
      description: "Personal site using React, Bootstrap, Animate.css.",
      imgUrl: portfolio,
    },
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <h2>Projects</h2>
                  <p>
                    Here are some of the full-stack, frontend, and AI-based
                    projects I've worked on.
                  </p>
                  <Tab.Container id="projects-tabs" defaultActiveKey="all">
                    <Nav
                      variant="pills"
                      className="nav-pills mb-5 justify-content-center align-items-center"
                    >
                      <Nav.Item>
                        <Nav.Link eventKey="all">All Projects</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="frontend">Frontend</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="backend">Backend / ML</Nav.Link>
                      </Nav.Item>
                    </Nav>
                    <Tab.Content className={isVisible ? "animate__animated animate__slideInUp" : ""}>
                      <Tab.Pane eventKey="all">
                        <Row>
                          {projects.map((project, index) => (
                            <ProjectCard key={index} {...project} />
                          ))}
                        </Row>
                      </Tab.Pane>
                      <Tab.Pane eventKey="frontend">
                        <Row>
                          {projects
                            .filter((p) => p.title === "YouTube UI Clone")
                            .map((project, index) => (
                              <ProjectCard key={index} {...project} />
                            ))}
                        </Row>
                      </Tab.Pane>
                      <Tab.Pane eventKey="backend">
                        <Row>
                          {projects
                            .filter((p) => p.title !== "YouTube UI Clone")
                            .map((project, index) => (
                              <ProjectCard key={index} {...project} />
                            ))}
                        </Row>
                      </Tab.Pane>
                    </Tab.Content>
                  </Tab.Container>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>

      <img
        className="background-image-right"
        src={colorSharp2}
        alt="Background Decoration"
      />
    </section>
  );
};
