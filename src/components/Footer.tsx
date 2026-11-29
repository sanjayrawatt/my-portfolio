import { Container } from "react-bootstrap";
import { site } from "../data/site";
import { SocialIcons } from "./SocialIcons";
import "./Footer.css";

const footerLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#connect", label: "Contact" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Container className="footer-row">
        <div>
          <a href="#home" className="footer-name">
            {site.name}
          </a>
          <p className="footer-tagline">Software Engineer · Building fast, scalable systems.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="footer-links">
            {footerLinks.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <SocialIcons items={["linkedin", "github", "leetcode", "email"]} />
      </Container>
      <Container className="footer-bottom">
        <small suppressHydrationWarning>
          © {year} {site.name}
        </small>
        <small>Built with React, TypeScript and Vite</small>
      </Container>
    </footer>
  );
}
