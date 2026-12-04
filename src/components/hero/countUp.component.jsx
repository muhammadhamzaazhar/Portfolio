import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "framer-motion";

const CountUp = ({ value, start, duration = 1.6, suffix = "" }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (!start || reduceMotion) {
      node.textContent = `${start || reduceMotion ? value : 0}${suffix}`;
      return undefined;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        node.textContent = `${Math.round(latest)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [value, start, duration, suffix, reduceMotion]);

  return <span ref={ref}>0{suffix}</span>;
};

export default CountUp;
