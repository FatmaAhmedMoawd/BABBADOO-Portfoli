'use client';

import React, { useEffect, useState } from 'react';

export interface TypewriterTextProps {
  text: string;
  /** ms per typed letter */
  typeSpeed?: number;
  /** ms per deleted letter */
  deleteSpeed?: number;
  /** pause once the whole line is typed */
  holdMs?: number;
}

/**
 * Types the line out letter by letter, deletes it, then starts again.
 * With prefers-reduced-motion the full line is shown statically.
 */
export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  typeSpeed = 55,
  deleteSpeed = 28,
  holdMs = 2200,
}) => {
  const [count, setCount] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(mq.matches);
    apply();
    setReady(true);
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    if (!ready || reduced) return;
    const chars = Array.from(text);
    let timer: number;
    if (count < chars.length) {
      timer = window.setTimeout(() => setCount((c) => c + 1), typeSpeed);
    } else {
      timer = window.setTimeout(() => setCount(0), holdMs);
    }
    return () => window.clearTimeout(timer);
  }, [count, ready, reduced, text, typeSpeed, holdMs]);

  if (!ready || reduced) return <>{text}</>;

  const shown = Array.from(text).slice(0, count).join('');
  return (
    <span aria-label={text}>
      <span aria-hidden="true">{shown}</span>
      <span aria-hidden="true" className="typewriter-caret" />
    </span>
  );
};
