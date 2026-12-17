import { motion } from "framer-motion";
import {
  SiReact, SiJavascript, SiHtml5, SiCss, SiTailwindcss, SiBootstrap, SiPwa,
  SiNodedotjs, SiExpress, SiJsonwebtokens, SiMongodb, SiMongoose, SiMysql,
  SiVercel, SiGit, SiPython, SiKotlin, SiAndroid,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { FiCloud, FiCode, FiShield, FiGlobe, FiDroplet, FiActivity } from "react-icons/fi";
import Reveal, { SectionTitle } from "./Reveal";
import { skills } from "../data";

// Connects the "icon" names in data.js to real icons
const icons = {
  react: SiReact, js: SiJavascript, html: SiHtml5, css: SiCss, tailwind: SiTailwindcss,
  bootstrap: SiBootstrap, pwa: SiPwa, node: SiNodedotjs, express: SiExpress, api: TbApi,
  jwt: SiJsonwebtokens, mongo: SiMongodb, mongoose: SiMongoose, sql: SiMysql,
  vercel: SiVercel, cloud: FiCloud, git: SiGit, python: SiPython, kotlin: SiKotlin,
  shield: FiShield, android: SiAndroid, network: FiGlobe, lab: FiDroplet, pulse: FiActivity,
};

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <SectionTitle eyebrow="02 · Skills">
          My <span className="grad-text">tech stack</span>
        </SectionTitle>

        <div className="skills-grid">
          {skills.map((group, gi) => (
            <Reveal key={group.group} delay={gi * 0.12}>
              <div className="glass skill-group">
                <h3>{group.group}</h3>
                <div className="chips">
                  {group.items.map((s, i) => {
                    const Icon = icons[s.icon] || FiCode;
                    return (
                      // Each skill pops in one after another
                      <motion.span
                        className="chip"
                        key={s.name}
                        initial={{ opacity: 0, scale: 0.6 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: gi * 0.12 + i * 0.05, type: "spring", stiffness: 260, damping: 18 }}
                      >
                        <Icon /> {s.name}
                      </motion.span>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
