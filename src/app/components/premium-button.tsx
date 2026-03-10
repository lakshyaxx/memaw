import { motion } from "motion/react";
import { useState, useRef } from "react";
import { Link } from "react-router";

interface PremiumButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "dark";
  className?: string;
  icon?: React.ReactNode;
}

export function PremiumButton({
  children,
  to,
  onClick,
  variant = "primary",
  className = "",
  icon,
}: PremiumButtonProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  const baseStyles = "inline-flex items-center gap-2 rounded-full font-semibold transition-all relative overflow-hidden";
  
  const variantStyles = {
    primary: "bg-[#D4FF00] text-[#0A0A0A] hover:bg-[#E5FF33]",
    secondary: "bg-white text-[#0A0A0A] hover:bg-[#F6F6F7]",
    dark: "bg-[#0A0A0A] text-white hover:bg-[#1A1A1A]",
  };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && <span className="relative z-10">{icon}</span>}
    </>
  );

  const motionProps = {
    ref: buttonRef,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    animate: {
      x: mousePosition.x * 0.1,
      y: mousePosition.y * 0.1,
    },
    transition: {
      type: "spring",
      stiffness: 150,
      damping: 15,
      mass: 0.1,
    },
    className: `${baseStyles} ${variantStyles[variant]} ${className}`,
  };

  if (to) {
    return (
      <motion.div {...motionProps}>
        <Link to={to} className="px-6 py-3 block">
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button {...motionProps} onClick={onClick} className="px-6 py-3">
      {content}
    </motion.button>
  );
}
