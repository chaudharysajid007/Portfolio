import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../data";

// Intro screen: logo spins in, bar fills to 100%, then the screen slides up
export default function Loader({ onDone }) {
  const [count, setCount] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    if (count < 100) {
      const t = setTimeout(() => setCount((c) => Math.min(c + 2, 100)), 18);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => doneRef.current(), 400);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <motion.div
      className="loader"
      exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <motion.div
        className="loader-logo"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {profile.initials}
      </motion.div>
      <div className="loader-bar">
        <span style={{ width: `${count}%` }} />
      </div>
      <div className="loader-count mono">{count}%</div>
    </motion.div>
  );
}
