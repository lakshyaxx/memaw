import { motion } from "motion/react";
import { ReactNode } from "react";

interface NeonAccentProps {
  children: ReactNode;
  className?: string;
  color?: "cyan" | "purple" | "green" | "orange";
}

export function NeonAccent({ children, className = "", color = "cyan" }: NeonAccentProps) {
  const colorClasses = {
    cyan: "from-cyan-400 to-blue-500 shadow-[0_0_30px_rgba(34,211,238,0.5)]",
    purple: "from-purple-400 to-pink-500 shadow-[0_0_30px_rgba(168,85,247,0.5)]",
    green: "from-green-400 to-emerald-500 shadow-[0_0_30px_rgba(34,197,94,0.5)]",
    orange: "from-orange-400 to-red-500 shadow-[0_0_30px_rgba(251,146,60,0.5)]",
  };

  return (
    <span className={`relative inline-block ${className}`}>
      <motion.span
        className={`absolute -inset-1 bg-gradient-to-r ${colorClasses[color]} rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200`}
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <span className="relative">{children}</span>
    </span>
  );
}