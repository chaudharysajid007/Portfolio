import { motion } from "framer-motion";

// Wrap anything in <Reveal> to make it fade and slide in when you scroll to it
export default function Reveal({ children, delay = 0, y = 40, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Small label + big heading used at the top of every section
export function SectionTitle({ eyebrow, children }) {
  return (
    <Reveal>
      <p className="eyebrow mono">{eyebrow}</p>
      <h2 className="title">{children}</h2>
    </Reveal>
  );
}
