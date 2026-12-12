import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowRight, FiFileText } from "react-icons/fi";
import { profile } from "../data";

// Typing effect that cycles through profile.roles
function useTypewriter(words, speed = 70, pause = 1600) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timer;
    if (!deleting && text === word) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((n) => n + 1);
    } else {
      timer = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? speed / 2 : speed
      );
    }
    return () => clearTimeout(timer);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

// Children appear one after another
const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const role = useTypewriter(profile.roles);

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        {/* Left side: text */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="badge">
            <span className="dot" /> Open to work · {profile.location}
          </motion.div>

          <motion.h1 variants={item}>
            Hi, I'm <span className="grad-text">{profile.name}</span>
          </motion.h1>

          <motion.div variants={item} className="role mono">
            {role}
            <span className="caret" />
          </motion.div>

          <motion.p variants={item} className="tag">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="hero-cta">
            <a href="#projects" className="btn primary">
              View my work <FiArrowRight />
            </a>
            <a href={profile.resume} className="btn" target="_blank" rel="noreferrer">
              Resume <FiFileText />
            </a>
          </motion.div>

          <motion.div variants={item} className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><FiMail /></a>
          </motion.div>
        </motion.div>

        {/* Right side: your photo with a spinning glow ring and floating badges */}
        <motion.div
          className="hero-photo"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="photo-wrap"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="photo-glow" />
            <div className="photo-ring" />
            <img src={profile.photo} alt={profile.name} />

            <motion.div
              className="float-chip chip-1"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              🧪 MLT @ NIH
            </motion.div>
            <motion.div
              className="float-chip chip-2"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              ⚛️ MERN Developer
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
