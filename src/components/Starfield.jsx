import { useEffect, useRef } from "react";

// ===== Change these to customise the stars =====
const STAR_COLOR = "220, 225, 240"; // silver. For red dots use "255, 70, 90"
const SHOOTING_STARS = true;        // set false to turn off shooting stars
const DENSITY = 3500;               // lower number = more stars

export default function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, raf;
    let stars = [];
    let shooters = [];
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    // Create stars to fit the screen size
    const makeStars = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.floor((w * h) / DENSITY), 450);
      stars = Array.from({ length: count }, () => {
        const depth = Math.random(); // 0 = far away, 1 = close
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.3 + depth * 1.4,
          depth,
          phase: Math.random() * Math.PI * 2,
          twinkle: 0.5 + Math.random() * 2,
          drift: 0.02 + depth * 0.12,
        };
      });
    };

    const spawnShooter = () => {
      shooters.push({
        x: Math.random() * w * 0.7 + w * 0.3,
        y: Math.random() * h * 0.4,
        len: 120 + Math.random() * 120,
        speed: 9 + Math.random() * 6,
        life: 1,
      });
    };

    let last = performance.now();
    let nextShooter = 2500;

    const draw = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;
      ctx.clearRect(0, 0, w, h);

      // Smooth mouse movement for the 3D depth effect
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      for (const s of stars) {
        s.y -= s.drift * (dt / 16);
        if (s.y < -5) { s.y = h + 5; s.x = Math.random() * w; }

        const alpha = 0.35 + 0.65 * Math.abs(Math.sin(s.phase + now * 0.001 * s.twinkle));
        const px = s.x + mouse.x * s.depth * 25;
        const py = s.y + mouse.y * s.depth * 25;

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${STAR_COLOR}, ${alpha})`;
        ctx.fill();

        // Big stars get a soft glow and a sparkle cross
        if (s.r > 1.35) {
          ctx.beginPath();
          ctx.arc(px, py, s.r * 3.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${STAR_COLOR}, ${alpha * 0.12})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(${STAR_COLOR}, ${alpha * 0.5})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(px - s.r * 4, py); ctx.lineTo(px + s.r * 4, py);
          ctx.moveTo(px, py - s.r * 4); ctx.lineTo(px, py + s.r * 4);
          ctx.stroke();
        }
      }

      // Shooting stars
      if (SHOOTING_STARS) {
        nextShooter -= dt;
        if (nextShooter <= 0) {
          spawnShooter();
          nextShooter = 3000 + Math.random() * 5000;
        }
        shooters = shooters.filter((s) => s.life > 0);
        for (const s of shooters) {
          s.x -= s.speed * (dt / 16);
          s.y += s.speed * 0.45 * (dt / 16);
          s.life -= 0.012 * (dt / 16);
          const tx = s.x + s.len;
          const ty = s.y - s.len * 0.45;
          const grad = ctx.createLinearGradient(s.x, s.y, tx, ty);
          grad.addColorStop(0, `rgba(255,255,255,${Math.max(s.life, 0)})`);
          grad.addColorStop(1, "rgba(255,255,255,0)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();
        }
      }

      raf = requestAnimationFrame(draw);
    };

    const onMouse = (e) => {
      mouse.tx = e.clientX / w - 0.5;
      mouse.ty = e.clientY / h - 0.5;
    };

    // Pause when the tab is hidden to save battery
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduceMotion) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };

    makeStars();
    if (reduceMotion) {
      draw(performance.now());
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(draw);
    }

    window.addEventListener("resize", makeStars);
    window.addEventListener("mousemove", onMouse);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", makeStars);
      window.removeEventListener("mousemove", onMouse);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}
