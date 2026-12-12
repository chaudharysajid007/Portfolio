import Reveal, { SectionTitle } from "./Reveal";
import { about } from "../data";

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionTitle eyebrow="01 · About">
          Where the <span className="grad-text">lab meets code</span>
        </SectionTitle>

        <div className="about-grid">
          <Reveal className="about-text">
            {about.text.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>

          <div>
            <div className="stats">
              {about.stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.1}>
                  <div className="glass stat">
                    <b className="grad-text">{s.value}</b>
                    <small>{s.label}</small>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Code card from your LIMS project (moved here from the hero) */}
            <Reveal delay={0.3}>
              <div className="code-card" style={{ marginTop: 14 }}>
                <div className="code-head">
                  <i /><i /><i />
                  <span className="mono">lims/results.js</span>
                </div>
                <div className="code-body mono">
                  <span className="k">const</span> result = <span className="k">await</span> Result.<span className="p">create</span>({"{"}{"\n"}
                  {"  "}patient: <span className="s">"MRN-1042"</span>,{"\n"}
                  {"  "}test: <span className="s">"CBC"</span>,{"\n"}
                  {"  "}status: <span className="s">"verified"</span>,{"\n"}
                  {"}"});{"\n\n"}
                  <span className="k">await</span> <span className="p">approve</span>(result, <span className="s">"SuperAdmin"</span>);{"\n"}
                  <span className="k">await</span> <span className="p">generatePDF</span>(result);{"\n\n"}
                  <span className="c">// ✓ Report released to reception</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
