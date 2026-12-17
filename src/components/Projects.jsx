import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { SectionTitle } from "./Reveal";
import { projects } from "../data";

const FIRST_SHOWN = 6; // how many projects show before "Show all"

// Card that tilts in 3D when the mouse moves over it
function TiltCard({ children }) {
  const [style, setStyle] = useState({});

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setStyle({ transform: `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-6px)` });
  };

  return (
    <div
      className="glass project"
      style={{ ...style, transition: "transform .2s ease-out, border-color .3s" }}
      onMouseMove={onMove}
      onMouseLeave={() => setStyle({})}
    >
      {children}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);

  // Filter tabs are built from the categories in data.js.
  // They only appear when you have more than one category.
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const visible = showAll ? filtered : filtered.slice(0, FIRST_SHOWN);

  return (
    <section id="projects">
      <div className="container">
        <SectionTitle eyebrow="03 · Projects">
          Things I've <span className="grad-text">built</span>
        </SectionTitle>

        {categories.length > 2 && (
          <div className="filters">
            {categories.map((c) => (
              <button
                key={c}
                className={filter === c ? "active" : ""}
                onClick={() => {
                  setFilter(c);
                  setShowAll(false);
                }}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard>
                  <div className="project-img">
                    {p.image ? (
                      <img src={p.image} alt={p.title} loading="lazy" />
                    ) : (
                      <div className="project-cover">{p.title}</div>
                    )}
                  </div>

                  <div className="project-body">
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    {p.highlights?.length > 0 && (
                      <ul className="project-highlights">
                        {p.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    )}
                    <div className="tags">
                      {p.tags.map((t) => (
                        <span key={t} className="mono">{t}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer" className="btn primary">
                          <FiExternalLink /> Live demo
                        </a>
                      )}
                      {p.code && (
                        <a href={p.code} target="_blank" rel="noreferrer" className="btn">
                          <FiGithub /> Code
                        </a>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length > FIRST_SHOWN && (
          <div className="show-more">
            <button className="btn" onClick={() => setShowAll(!showAll)}>
              {showAll ? (
                <>Show less <FiChevronUp /></>
              ) : (
                <>Show all {filtered.length} projects <FiChevronDown /></>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
