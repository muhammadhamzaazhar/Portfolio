import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const Typewriter = ({ words, typeSpeed = 60, deleteSpeed = 32, pause = 1900 }) => {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const word = words[index % words.length];
    let delay = deleting ? deleteSpeed : typeSpeed;
    let next;

    if (!deleting && text === word) {
      delay = pause;
      next = () => setDeleting(true);
    } else if (deleting && text === "") {
      delay = 250;
      next = () => {
        setDeleting(false);
        setIndex((value) => (value + 1) % words.length);
      };
    } else {
      next = () => setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }

    const timeout = setTimeout(next, delay);
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause, reduceMotion]);

  return (
    <span className="typewriter">
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">{reduceMotion ? words[0] : text}</span>
      <span className="typewriter__cursor" aria-hidden="true">
        |
      </span>
    </span>
  );
};

export default Typewriter;
