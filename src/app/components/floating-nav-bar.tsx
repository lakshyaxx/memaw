import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Home, Settings, DollarSign, Mail } from "lucide-react";
import { Link, useLocation } from "react-router";

export function FloatingNavBar() {
  const mouseX = useMotionValue(Infinity);

  const navItems = [
    { icon: Home, path: "/", label: "Home" },
    { icon: Settings, path: "/services", label: "Services" },
    { icon: DollarSign, path: "/pricing", label: "Pricing" },
    { icon: Mail, path: "/contact", label: "Contact", isSpecial: true },
  ];

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="flex items-center gap-2 bg-[#2A2A2A]/95 backdrop-blur-xl rounded-full px-4 py-3 shadow-2xl">
        {navItems.map((item, index) => (
          <NavItem
            key={item.path}
            item={item}
            mouseX={mouseX}
            index={index}
          />
        ))}
      </div>
    </motion.div>
  );
}

function NavItem({
  item,
  mouseX,
  index,
}: {
  item: { icon: any; path: string; label: string; isSpecial?: boolean };
  mouseX: any;
  index: number;
}) {
  const location = useLocation();
  const isActive = location.pathname === item.path;
  const ref = React.useRef<HTMLAnchorElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-150, 0, 150], [48, 64, 48]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <Link to={item.path} ref={ref}>
      <motion.div
        style={{ width }}
        className={`relative h-12 flex items-center justify-center rounded-full transition-colors ${
          item.isSpecial
            ? "bg-[#22D3EE] hover:bg-[#06B6D4]"
            : isActive
            ? "bg-[#404040]"
            : "hover:bg-[#383838]"
        }`}
      >
        <item.icon
          className={`w-5 h-5 ${
            item.isSpecial ? "text-[#0A0A0A]" : isActive ? "text-white" : "text-gray-400"
          }`}
        />
      </motion.div>
    </Link>
  );
}