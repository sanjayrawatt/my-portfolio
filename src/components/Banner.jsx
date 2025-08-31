// BANNER.JSX - HOMEPAGE INTRODUCTION SECTION

import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { ArrowRightCircle } from "react-bootstrap-icons";
import TrackVisibility from "react-on-screen";

import headerImg from "../assets/img/header-img.svg";
import linkedinIcon from "../assets/img/nav-icon1.svg";
import instagramIcon from "../assets/img/insta-icon.svg";
import githubIcon from "../assets/img/nav-icon3.svg";
import "animate.css";
import "./Banner.css"; // Create if you had custom CSS

export const Banner = () => {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("");
  const [delta, setDelta] = useState(300 - Math.random() * 100);
  const [index, setIndex] = useState(1);
  const toRotate = ["Full Stack Developer", "DSA Enthusiast", "CSE Undergrad"];
  const period = 2000;

  useEffect(() => {
    const ticker = setInterval(() => tick(), delta);
    return () => clearInterval(ticker);
  }, [text]);

  const tick = () => {
    const i = loopNum % toRotate.length;
    const fullText = toRotate[i];
    const updatedText = isDeleting
      ? fullText.substring(0, text.length - 1)
      : fullText.substring(0, text.length + 1);

    setText(updatedText);
    setDelta(isDeleting ? (prev) => prev / 2 : delta);

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setIndex((prev) => prev - 1);
      setDelta(period);
    } else if (isDeleting && updatedText === "") {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setIndex(1);
      setDelta(500);
    } else {
      setIndex((prev) => prev + 1);
    }
  };

  return (
    <section className="banner" id="home">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6} xl={7}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <span className="tagline">Welcome to my Portfolio</span>
                  <h1>
                    {`Hi! I'm Sanjay`}{" "}
                    <span className="txt-rotate" data-period="1000" data-rotate={JSON.stringify(toRotate)}>
                      <span className="wrap">{text}</span>
                    </span>
                  </h1>
                  <p>
                    I’m a Computer Science undergrad at Graphic Era Hill University, passionate about building scalable full‑stack applications. 
                    <br></br>
                    I enjoy solving complex problems with clean, efficient code, exploring modern tech stacks like React, Node.js, and MongoDB, and strengthening data structures and algorithms
                  </p>
                  <div className="social-icon">
                    <a href="https://www.linkedin.com/in/sanjay-singh-rawat-2483471a6/" target="_blank" rel="noreferrer">
                      <img src={linkedinIcon} alt="LinkedIn" />
                    </a>
                    <a href="https://github.com/sanjayrawatt" target="_blank" rel="noreferrer">
                      <img src={githubIcon} alt="GitHub" />
                    </a>
                    <a href="https://www.instagram.com/sanjayrawat.27/" target="_blank" rel="noreferrer">
                      <img src={instagramIcon} alt="Instagram" />
                    </a>
                  </div>
                  <a href="#connect">
                    <button className="vvd">
                      <span>Let’s Connect</span> <ArrowRightCircle size={25} />
                    </button>
                  </a>
                </div>
              )}
            </TrackVisibility>
          </Col>
          <Col xs={12} md={6} xl={5}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div className={isVisible ? "animate__animated animate__zoomIn" : ""}>
                  {/* <img src={headerImg} alt="Header Img" loading="lazy" /> */}
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
