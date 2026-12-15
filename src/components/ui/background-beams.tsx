"use client";
// Background Beams — adapted from Aceternity UI (ui.aceternity.com/components/background-beams)
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { memo } from "react";

const path = (i: number) => {
  const dx = i * 7;
  const dy = i * 8;
  return `M${-380 + dx} ${-189 - dy}C${-380 + dx} ${-189 - dy} ${-312 + dx} ${
    216 - dy
  } ${152 + dx} ${343 - dy}C${616 + dx} ${470 - dy} ${684 + dx} ${
    875 - dy
  } ${684 + dx} ${875 - dy}`;
};

const PATHS = Array.from({ length: 40 }, (_, i) => path(i));
// only a subset get a moving highlight, keeps it calm and cheap
const ANIMATED = PATHS.filter((_, i) => i % 3 === 0);

export const BackgroundBeams = memo(({ className }: { className?: string }) => {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 flex items-center justify-center [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]",
        className,
      )}
    >
      <svg
        className="absolute h-full w-full"
        width="100%"
        height="100%"
        viewBox="0 0 696 316"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={PATHS.join(" ")}
          stroke="url(#beams-static)"
          strokeOpacity="0.12"
          strokeWidth="0.5"
        />
        {ANIMATED.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke={`url(#beam-grad-${i})`}
            strokeOpacity="0.9"
            strokeWidth="0.8"
          />
        ))}
        <defs>
          {ANIMATED.map((_, i) => (
            <motion.linearGradient
              id={`beam-grad-${i}`}
              key={i}
              initial={{ x1: "0%", x2: "0%", y1: "0%", y2: "0%" }}
              animate={{
                x1: ["0%", "100%"],
                x2: ["0%", "95%"],
                y1: ["0%", "100%"],
                y2: ["0%", `${93 + ((i * 7) % 8)}%`],
              }}
              transition={{
                duration: 10 + ((i * 3) % 10),
                ease: "easeInOut",
                repeat: Infinity,
                delay: (i * 1.7) % 10,
              }}
            >
              <stop style={{ stopColor: "rgb(var(--emerald-400))" }} stopOpacity="0" />
              <stop style={{ stopColor: "rgb(var(--emerald-400))" }} />
              <stop offset="32.5%" style={{ stopColor: "rgb(var(--emerald-300))" }} />
              <stop offset="100%" style={{ stopColor: "rgb(var(--emerald-300))" }} stopOpacity="0" />
            </motion.linearGradient>
          ))}
          <radialGradient
            id="beams-static"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(352 34) rotate(90) scale(555 1560.62)"
          >
            <stop offset="0.0666667" stopColor="#d4d4d4" />
            <stop offset="0.243243" stopColor="#d4d4d4" />
            <stop offset="0.43594" stopColor="white" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
});

BackgroundBeams.displayName = "BackgroundBeams";
