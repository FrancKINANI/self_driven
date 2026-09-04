'use client';

import { useEffect, useState } from 'react';

interface WordRotatorProps {
  words: string[];
  interval?: number;
}

export default function WordRotator({ words, interval = 2600 }: WordRotatorProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % words.length);
    }, interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span key={index} className="inline-block animate-[fade-in-up_0.55s_ease_both] text-orange-300">
      {words[index]}
    </span>
  );
}
