"use client";
import { Icon } from "@iconify/react/dist/iconify.js";
import { motion } from "framer-motion";
import Image from "next/image";
import SocialMedia, { CV_FILENAME, CV_PATH } from "./SocialMedia";
import { FlipWords } from "./ui/flip-words";
import { MovingBorder } from "./ui/moving-border";
import { Spotlight } from "./ui/spotlight";
import { TextGenerateEffect } from "./ui/text-generate-effect";

const highlights = [
  { value: "2+ years", label: "Professional experience" },
  { value: "2 SaaS", label: "SajiloHMS · SajiloRMS" },
  { value: "8+", label: "Personal projects shipped" },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

const Home = () => {
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:pb-28">
      {/* Aceternity-style grid backdrop, faded at the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(var(--line),0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(var(--line),0.045)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black_20%,transparent_80%)]"
      />
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="rgb(var(--emerald-300))"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <motion.p
            {...fadeUp(0)}
            className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-emerald-400"
          >
            Full-stack developer · Sajilo Softwares
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m Samikshya.
            <br />
            {/* one line at every width: font scales with the viewport so the
                longest phrase always fits beside "I build" */}
            <span className="block whitespace-nowrap text-[clamp(1.5rem,7.8vw,3.75rem)] lg:text-[clamp(2.5rem,4.4vw,3.5rem)]">
              <span className="text-zinc-500">I build </span>
              <FlipWords
                words={[
                  "hotel platforms.",
                  "restaurant POS.",
                  "reliable web apps.",
                  "clean interfaces.",
                ]}
                className="text-emerald-400"
              />
            </span>
          </motion.h1>

          <TextGenerateEffect
            words="I design intuitive interfaces, build scalable backend systems, and automate deployments — taking products from idea to production with TypeScript, Next.js, Node.js and Prisma."
            delay={0.4}
            duration={0.6}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          />

          <motion.div
            {...fadeUp(0.24)}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              View my work
              <Icon icon="lucide:arrow-right" width="16" />
            </a>
            <MovingBorder
              as="a"
              href={CV_PATH}
              download={CV_FILENAME}
              duration={5}
              innerClassName="bg-zinc-950 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors group-hover:bg-zinc-900"
            >
              <Icon icon="lucide:download" width="16" />
              Download CV
            </MovingBorder>
            <SocialMedia className="sm:ml-3" />
          </motion.div>

          <motion.dl
            {...fadeUp(0.32)}
            className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-white/5 pt-8"
          >
            {highlights.map((h) => (
              <div key={h.label}>
                <dt className="text-lg font-semibold text-white sm:text-xl">
                  {h.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-zinc-500 sm:text-sm">
                  {h.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="relative aspect-[4/5]">
            {/* soft glow behind the subject — no box or border */}
            <div className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(var(--emerald-500)/0.32),rgb(var(--emerald-500)/0.08)_60%,transparent)]" />
            <div className="absolute inset-0">
              <Image
                src="/profile-formal2-nobg.png"
                alt="Portrait of Samikshya Chhetri"
                fill
                priority
                sizes="(min-width: 1024px) 384px, 90vw"
                className="object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-950 to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
