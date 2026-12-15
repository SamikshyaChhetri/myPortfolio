"use client";
// Card Spotlight — adapted from Aceternity UI's hover-spotlight cards
// (ui.aceternity.com/components/card-spotlight): a soft glow follows the cursor.
import { cn } from "@/lib/utils";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { MouseEvent, ReactNode } from "react";

export const CardSpotlight = ({
  children,
  className,
  radius = 320,
  color = "rgb(var(--emerald-500) / 0.12)",
}: {
  children: ReactNode;
  className?: string;
  radius?: number;
  color?: string;
}) => {
  const mouseX = useMotionValue(-radius);
  const mouseY = useMotionValue(-radius);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const glow = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, ${color}, transparent 80%)`;
  const ring = useMotionTemplate`radial-gradient(${
    radius * 0.6
  }px circle at ${mouseX}px ${mouseY}px, rgba(52, 211, 153, 0.45), transparent 80%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      className={cn(
        "group/spotlight relative overflow-hidden rounded-xl border border-white/5 bg-zinc-900/50",
        className
      )}
    >
      {/* border highlight */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
        style={{
          background: ring,
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: 1,
        }}
      />
      {/* inner glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
        style={{ background: glow }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
};
