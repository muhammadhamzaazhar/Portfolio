import { useEffect, useRef, useState } from "react";

const HeroCanvas = ({ anchorRef, visible = true }) => {
  const canvasRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let dispose;

    const start = () => {
      import("./heroScene")
        .then(({ createHeroScene }) => {
          if (cancelled || !canvasRef.current) return;
          const styles = getComputedStyle(document.documentElement);
          const accent = styles.getPropertyValue("--accent-rgb").trim();
          const accent2 = styles.getPropertyValue("--accent-2-rgb").trim();
          dispose = createHeroScene(canvasRef.current, {
            accent: `rgb(${accent})`,
            accent2: `rgb(${accent2})`,
            anchor: anchorRef.current,
            reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          });
          setLoaded(true);
        })
        .catch(() => {});
    };

    const idleId =
      "requestIdleCallback" in window
        ? window.requestIdleCallback(start, { timeout: 1500 })
        : window.setTimeout(start, 400);

    return () => {
      cancelled = true;
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      if (dispose) dispose();
    };
  }, [anchorRef]);

  return (
    <canvas
      ref={canvasRef}
      className={`hero__canvas ${loaded && visible ? "is-loaded" : ""}`}
      aria-hidden="true"
    />
  );
};

export default HeroCanvas;
