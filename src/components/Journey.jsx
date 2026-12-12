import { motion } from "framer-motion";
import { SectionTitle } from "./Reveal";
import { experience } from "../data";

// Education and work timeline. Hides itself if "experience" in data.js is empty.
export default function Journey() {
  if (!experience.length) return null;

  return (
    <section id="journey">
      <div className="container">
        <SectionTitle eyebrow="04 · Journey">
          Education & <span className="grad-text">experience</span>
        </SectionTitle>

        <div className="timeline">
          {experience.map((e, i) => (
            <motion.div
              key={e.role + e.company}
              className="t-item"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="glass t-card">
                <header>
                  <h3>{e.role}</h3>
                  <span className="period mono">{e.period}</span>
                </header>
                <div className="company">{e.company}</div>
                <ul>
                  {e.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
