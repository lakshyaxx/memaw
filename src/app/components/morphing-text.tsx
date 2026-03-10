import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface MorphingTextProps {
  words: string[];
  className?: string;
}

export function MorphingText({ words, className = "" }: MorphingTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <div className={`relative inline-block ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{
            opacity: i === index ? 1 : 0,
            y: i === index ? 0 : 20,
            filter: i === index ? "blur(0px)" : "blur(10px)",
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className={`absolute inset-0 ${
            i === index ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {word}
        </motion.span>
      ))}
      <span className="opacity-0">{words[0]}</span>
    </div>
  );
}
