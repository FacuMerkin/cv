import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Se reproduce una sola vez por sesión: si volvés a README.md ya aparece completo.
let alreadyTyped = false;

/** Efecto de escritura letra por letra. Respeta prefers-reduced-motion. */
export function useTypewriter(text: string, { delay = 350, speed = 55 } = {}) {
  const reduce = useReducedMotion();
  const skip = alreadyTyped || !!reduce;
  const [count, setCount] = useState(skip ? text.length : 0);

  useEffect(() => {
    if (skip) return;
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      i += 1;
      setCount(i);
      if (i < text.length) timer = setTimeout(tick, speed + Math.random() * speed);
      else alreadyTyped = true;
    };
    timer = setTimeout(tick, delay);
    return () => clearTimeout(timer);
  }, [text, delay, speed, skip]);

  return { typed: text.slice(0, count), done: count >= text.length };
}
