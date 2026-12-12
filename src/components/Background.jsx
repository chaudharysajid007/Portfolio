import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Starfield from "./Starfield";

// Everything behind the page: grid, stars, glow blobs, cursor glow and scroll bar
export default function Background() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const [glow, setGlow] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const move = (e) => setGlow({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <motion.div className="progress" style={{ scaleX }} />
      <div className="bg-grid" />
      <Starfield />
      <div className="blob one" />
      <div className="blob two" />
      <div className="cursor-glow" style={{ left: glow.x, top: glow.y }} />
    </>
  );
}
