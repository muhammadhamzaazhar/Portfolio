import { useEffect } from "react";

let activeLocks = 0;

const useBodyLock = (locked) => {
  useEffect(() => {
    if (!locked) return undefined;

    activeLocks += 1;
    document.body.classList.add("is-locked");

    return () => {
      activeLocks -= 1;
      if (activeLocks === 0) document.body.classList.remove("is-locked");
    };
  }, [locked]);
};

export default useBodyLock;
