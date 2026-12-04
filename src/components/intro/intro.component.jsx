import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import useBodyLock from "../../hooks/useBodyLock";
import { profile } from "../../utils/data";
import "./intro.styles.scss";

const CHARS = "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF<>/{}[]";
const DURATION_MS = 1900;

const Intro = ({ onDone }) => {
  const canvasRef = useRef(null);
  const [leaving, setLeaving] = useState(false);
  useBodyLock(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const accent =
      getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim() ||
      "0, 229, 255";

    let width = 0;
    let height = 0;
    let fontSize = 16;
    let drops = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fontSize = width < 700 ? 13 : 16;
      const columns = Math.ceil(width / fontSize);
      drops = Array.from({ length: columns }, () => ({
        y: (Math.random() * 1.3 - 0.5) * height,
        speed: 320 + Math.random() * 520,
      }));
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, width, height);
    };

    resize();

    let frameId;
    let last = performance.now();
    const pick = () => CHARS[Math.floor(Math.random() * CHARS.length)];

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      ctx.fillStyle = "rgba(0, 0, 0, 0.13)";
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px "JetBrains Mono Variable", "Courier New", monospace`;
      ctx.textAlign = "center";

      drops.forEach((drop, i) => {
        const x = i * fontSize + fontSize / 2;

        ctx.fillStyle = "#effeff";
        ctx.fillText(pick(), x, drop.y);

        ctx.fillStyle = `rgba(${accent}, 0.85)`;
        ctx.fillText(pick(), x, drop.y - fontSize);

        drop.y += drop.speed * dt;
        if (drop.y > height + 40) {
          drop.y = -Math.random() * 240;
          drop.speed = 320 + Math.random() * 520;
        }
      });

      frameId = requestAnimationFrame(frame);
    };

    frameId = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    const timer = setTimeout(() => setLeaving(true), DURATION_MS);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(timer);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <motion.div
      className="intro"
      initial={{ opacity: 1 }}
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      onAnimationComplete={() => leaving && onDone()}
      onClick={() => setLeaving(true)}
      role="presentation"
    >
      <canvas ref={canvasRef} className="intro__canvas" />
      <div className="intro__center">
        <p className="intro__logo">
          <span>&lt;</span>
          {profile.initials}
          <span>/&gt;</span>
        </p>
        <p className="intro__status">initializing portfolio</p>
        <span className="intro__bar" style={{ animationDuration: `${DURATION_MS}ms` }} />
      </div>
      <p className="intro__skip">click anywhere to skip</p>
    </motion.div>
  );
};

export default Intro;
