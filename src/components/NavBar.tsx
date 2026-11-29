import { useEffect, useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { navSections, site, type SectionId } from "../data/site";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { SocialIcons } from "./SocialIcons";

const sectionIds: SectionId[] = navSections.map((s) => s.id);

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const active = useScrollSpy(sectionIds, "home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Navbar
      expand="lg"
      fixed="top"
      expanded={expanded}
      onToggle={setExpanded}
      collapseOnSelect
      className={scrolled || expanded ? "scrolled" : ""}
    >
      <Container>
        <Navbar.Brand href="#home" className="brand-name">
          {site.name}
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" aria-expanded={expanded} aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </Navbar.Toggle>

        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto align-items-lg-center">
            {navSections.map(({ id, label }) => (
              <Nav.Link
                key={id}
                href={`#${id}`}
                className={`navbar-link${active === id ? " active" : ""}`}
                aria-current={active === id ? "page" : undefined}
              >
                {label}
              </Nav.Link>
            ))}
            <Nav.Link href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="resume-link">
              Resume
            </Nav.Link>
          </Nav>

          <span className="navbar-text">
            <SocialIcons items={["linkedin", "leetcode", "email"]} />
            <a href="#connect" className="vvd" onClick={() => setExpanded(false)}>
              <span>Let’s Connect</span>
            </a>
          </span>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
