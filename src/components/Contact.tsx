import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { Col, Container, Row } from "react-bootstrap";
import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import { site } from "../data/site";

interface ContactForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

type SendStatus =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "success" }
  | { state: "error"; message: string };

const emptyForm: ContactForm = { firstName: "", lastName: "", email: "", phone: "", message: "" };

const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env;

const contactLinks = [
  { icon: "bi-envelope", label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: "bi-linkedin", label: "LinkedIn", value: "Sanjay Singh Rawat", href: site.links.linkedin },
  { icon: "bi-file-earmark-person", label: "Resume", value: "View my resume", href: site.resumeUrl },
] as const;

function errorMessage(err: unknown): string {
  if (err instanceof EmailJSResponseStatus && err.status === 429) {
    return "Too many messages right now. Please try again in a minute.";
  }
  return `Couldn’t send your message. Please email me at ${site.email}.`;
}

export function Contact() {
  const [form, setForm] = useState<ContactForm>(emptyForm);
  const [status, setStatus] = useState<SendStatus>({ state: "idle" });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.state === "sending") return;

    if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
      console.error("EmailJS env vars are missing (VITE_EMAILJS_*).");
      setStatus({ state: "error", message: errorMessage(null) });
      return;
    }

    setStatus({ state: "sending" });
    try {
      await emailjs.send(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        {
          name: `${form.firstName} ${form.lastName}`.trim(),
          email: form.email,
          phone: form.phone || "Not given",
          time: new Date().toLocaleString(),
          message: form.message,
        },
        { publicKey: VITE_EMAILJS_PUBLIC_KEY },
      );
      setStatus({ state: "success" });
      setForm(emptyForm);
    } catch (err) {
      console.error(err);
      setStatus({ state: "error", message: errorMessage(err) });
    }
  };

  const sending = status.state === "sending";

  return (
    <section className="contact" id="connect">
      <Container>
        <div className="projects-panel panel-tight contact-panel">
          <Row className="g-5">
            <Col lg={5}>
              <h2>Let’s Talk</h2>
              <p className="contact-intro">
                Have a role, a project or just a question? Send me a message or reach out directly — I’ll get back to
                you soon.
              </p>
              <ul className="contact-links">
                {contactLinks.map(({ icon, label, value, href }) => {
                  const external = !href.startsWith("mailto:");
                  return (
                    <li key={label}>
                      <a
                        className="contact-link spotlight"
                        href={href}
                        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                      >
                        <i className={`bi ${icon}`} aria-hidden="true" />
                        <span>
                          <small>{label}</small>
                          {value}
                        </span>
                        <i className="bi bi-arrow-up-right contact-link-arrow" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </Col>
            <Col lg={7}>
              <form onSubmit={handleSubmit}>
                <Row className="g-2">
                  <Col sm={6}>
                    <input
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      type="text"
                      placeholder="First Name"
                      aria-label="First name"
                      autoComplete="given-name"
                      maxLength={50}
                      required
                    />
                  </Col>
                  <Col sm={6}>
                    <input
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      type="text"
                      placeholder="Last Name"
                      aria-label="Last name"
                      autoComplete="family-name"
                      maxLength={50}
                    />
                  </Col>
                  <Col sm={6}>
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      type="email"
                      placeholder="Email Address"
                      aria-label="Email address"
                      autoComplete="email"
                      maxLength={100}
                      required
                    />
                  </Col>
                  <Col sm={6}>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      type="tel"
                      placeholder="Phone No. (optional)"
                      aria-label="Phone number (optional)"
                      autoComplete="tel"
                      pattern="[0-9+\-\s()]{7,20}"
                      title="Digits, spaces, +, - and brackets only"
                    />
                  </Col>
                  <Col xs={12}>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={6}
                      placeholder="Message"
                      aria-label="Message"
                      maxLength={2000}
                      required
                    />
                    <button type="submit" disabled={sending}>
                      <span>{sending ? "Sending…" : "Send Message"}</span>
                    </button>
                  </Col>
                </Row>
                <p
                  role="status"
                  aria-live="polite"
                  className={`form-status ${status.state === "success" ? "success" : "danger"}`}
                >
                  {status.state === "success" && "Message sent successfully! I’ll get back to you soon."}
                  {status.state === "error" && status.message}
                </p>
              </form>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
}
