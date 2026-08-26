"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, ReactNode, MouseEvent } from "react";

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  glow?: boolean;
  style?: React.CSSProperties;
}

export function GlassPanel({
  children,
  className = "",
  tilt = true,
  glow = true,
  style = {}
}: GlassPanelProps) {
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), {
    stiffness: 260,
    damping: 24
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), {
    stiffness: 260,
    damping: 24
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!tilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: tilt ? rotateX : 0,
        rotateY: tilt ? rotateY : 0,
        transformStyle: "preserve-3d",
        background: "rgba(22, 17, 14, 0.85)",
        border: "1px solid rgba(245, 158, 11, 0.12)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        boxShadow: "0 10px 32px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 237, 213, 0.05)",
        ...style
      }}
      whileHover={glow ? {
        borderColor: "rgba(245, 158, 11, 0.35)",
        boxShadow: "0 18px 48px rgba(0, 0, 0, 0.85), 0 0 28px rgba(245, 158, 11, 0.12), inset 0 1px 0 rgba(245, 158, 11, 0.2)"
      } : {}}
      transition={{ duration: 0.25 }}
      className={`relative rounded-2xl overflow-hidden ${className}`}
    >
      {/* Subtle top edge golden specular reflection */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(245, 158, 11, 0.35), transparent)"
        }}
      />
      <div style={{ transform: "translateZ(10px)" }}>
        {children}
      </div>
    </motion.div>
  );
}
