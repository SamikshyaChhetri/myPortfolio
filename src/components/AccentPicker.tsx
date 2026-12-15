"use client";
import { Icon } from "@iconify/react/dist/iconify.js";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ACCENT_STORAGE_KEY } from "@/lib/accent";

// swatch colours are the dark-theme 400 shades from globals.css
export const accents = [
  { id: "emerald", label: "Emerald", swatch: "rgb(52 211 153)" },
  { id: "blue", label: "Blue", swatch: "rgb(96 165 250)" },
  { id: "violet", label: "Violet", swatch: "rgb(167 139 250)" },
  { id: "rose", label: "Rose", swatch: "rgb(251 113 133)" },
  { id: "amber", label: "Amber", swatch: "rgb(251 191 36)" },
  { id: "cyan", label: "Cyan", swatch: "rgb(34 211 238)" },
] as const;

type AccentId = (typeof accents)[number]["id"];

function applyAccent(id: AccentId) {
  const root = document.documentElement;
  if (id === "emerald") delete root.dataset.accent;
  else root.dataset.accent = id;
  try {
    localStorage.setItem(ACCENT_STORAGE_KEY, id);
  } catch {
    /* private mode etc. — colour still applies for this visit */
  }
}

const AccentPicker = ({ align = "right" }: { align?: "left" | "right" }) => {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<AccentId>("emerald");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrent(
      (document.documentElement.dataset.accent as AccentId) ?? "emerald"
    );
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pick = (id: AccentId) => {
    applyAccent(id);
    setCurrent(id);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Choose primary colour"
        aria-expanded={open}
        aria-haspopup="true"
        title="Primary colour"
        className="grid h-9 w-9 place-items-center rounded-md border border-white/10 text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
      >
        <span className="relative grid place-items-center">
          <Icon icon="lucide:palette" width="18" />
          <span className="absolute -bottom-1 -right-1 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-zinc-950" />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            role="menu"
            className={`absolute top-11 z-50 w-48 rounded-lg border border-white/10 bg-zinc-900/95 p-3 shadow-xl backdrop-blur ${
              align === "right" ? "right-0" : "left-0"
            }`}
          >
            <p className="mb-2.5 text-xs font-medium text-zinc-400">
              Primary colour
            </p>
            <div className="grid grid-cols-6 gap-2">
              {accents.map((a) => {
                const active = a.id === current;
                return (
                  <button
                    key={a.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    aria-label={a.label}
                    title={a.label}
                    onClick={() => pick(a.id)}
                    style={{ backgroundColor: a.swatch }}
                    className={`grid h-6 w-6 place-items-center rounded-full ring-offset-2 ring-offset-zinc-900 transition-transform hover:scale-110 ${
                      active ? "ring-2 ring-white" : ""
                    }`}
                  >
                    {active && (
                      <Icon
                        icon="lucide:check"
                        width="13"
                        style={{ color: "#141417" }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AccentPicker;
