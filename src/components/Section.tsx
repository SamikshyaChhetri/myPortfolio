import { motion } from "framer-motion";
import { FC, ReactNode } from "react";

export const SectionHeading: FC<{
  eyebrow: string;
  title: string;
  description?: string;
}> = ({ eyebrow, title, description }) => (
  <motion.div
    className="mb-12 max-w-2xl"
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
  >
    <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
      {eyebrow}
    </p>
    <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-base leading-relaxed text-zinc-400">
        {description}
      </p>
    )}
  </motion.div>
);

export const Section: FC<{
  id: string;
  children: ReactNode;
  className?: string;
  /** decorative background layer (Aceternity backgrounds etc.) */
  background?: ReactNode;
}> = ({ id, children, className = "", background }) => (
  <section
    id={id}
    className={`relative scroll-mt-20 overflow-hidden border-t border-white/5 px-5 py-20 sm:px-8 sm:py-28 ${className}`}
  >
    {background}
    <div className="relative z-10 mx-auto max-w-6xl">{children}</div>
  </section>
);
