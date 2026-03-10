import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

interface VerticalScrollTextProps {
  words: string[];
  className?: string;
}

export function VerticalScrollText({ words, className = "" }: VerticalScrollTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        {words.map((word, index) => {
          // Create staggered vertical movement for each word
          const yOffset = index * 150; // Spacing between words
          const y = useTransform(
            scrollYProgress,
            [0, 0.5, 1],
            [yOffset + 200, yOffset, yOffset - 200]
          );
          
          const opacity = useTransform(
            scrollYProgress,
            [0, 0.3, 0.5, 0.7, 1],
            [0, 1, 1, 1, 0]
          );

          return (
            <motion.div
              key={index}
              style={{ y, opacity }}
              className="absolute text-[#0A0A0A]/5 text-[150px] md:text-[200px] lg:text-[250px] font-bold whitespace-nowrap pointer-events-none select-none"
            >
              {word}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
