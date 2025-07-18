// FOOTER.JSX - WEBSITE FOOTER COMPONENT

import { Container, Row, Col } from "react-bootstrap";
// import { MailchimpForm } from "./MailchimpForm";
import navIcon1 from "../assets/img/nav-icon1.svg";
import navIcon2 from "../assets/img/nav-icon2.svg";
import navIcon3 from "../assets/img/nav-icon3.svg";
import "./Footer.css"; // Optional custom styles

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center">
          {/* <MailchimpForm /> */}
          <Col xs={12} sm={6}>
            <div className="footer-logo-circle">SSR</div>
          </Col>
          <Col xs={12} sm={6} className="text-center text-sm-end">
            <div className="social-icon">
              <a
                href="https://www.linkedin.com/in/sanjay-singh-rawat-2483471a6/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={navIcon1} alt="LinkedIn" />
              </a>
              <a
                href="https://www.instagram.com/sanjayrawat.27/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={navIcon2} alt="Instagram" />
              </a>
              <a
                href="https://github.com/sanjayrawatt"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={navIcon3} alt="GitHub" />
              </a>
            </div>
            <p>&copy; {new Date().getFullYear()} Sanjay Singh Rawat. All Rights Reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};
