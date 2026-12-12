import { useState } from "react";
import { FiMail, FiMapPin, FiSend, FiLinkedin, FiGithub } from "react-icons/fi";
import Reveal, { SectionTitle } from "./Reveal";
import { profile } from "../data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Opens the visitor's email app with the message already written
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email app...");
  };

  return (
    <section id="contact">
      <div className="container">
        <SectionTitle eyebrow="05 · Contact">
          Let's build <span className="grad-text">something</span>
        </SectionTitle>

        <div className="contact-grid">
          <Reveal>
            <div className="glass contact-info">
              <h3>Have a project or a role in mind?</h3>
              <p>
                I'm open to internships, junior developer roles and freelance work, especially
                healthcare and lab software. I usually reply within 24 hours.
              </p>
              <a className="contact-row" href={`mailto:${profile.email}`}>
                <FiMail /> {profile.email}
              </a>
              <a className="contact-row" href={profile.linkedin} target="_blank" rel="noreferrer">
                <FiLinkedin /> LinkedIn: chaudharysajid007
              </a>
              <a className="contact-row" href={profile.github} target="_blank" rel="noreferrer">
                <FiGithub /> GitHub: chaudharysajid007
              </a>
              <div className="contact-row">
                <FiMapPin /> {profile.location}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <form className="glass" onSubmit={onSubmit}>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" value={form.name} onChange={onChange} required placeholder="Your name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" name="email" value={form.email} onChange={onChange} required placeholder="you@email.com" />
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" value={form.message} onChange={onChange} required placeholder="Tell me about your project or role..." />
              </div>
              <button className="btn primary" type="submit" style={{ justifyContent: "center" }}>
                Send message <FiSend />
              </button>
              {status && <div className="form-status">{status}</div>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
