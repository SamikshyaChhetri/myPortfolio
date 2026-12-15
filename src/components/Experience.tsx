import { Icon } from "@iconify/react/dist/iconify.js";
import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { DotBackground, GlowBlob } from "./ui/backgrounds";
import { CardSpotlight } from "./ui/card-spotlight";

const products = [
  {
    name: "SajiloHMS",
    tagline: "Hotel management platform",
    icon: "lucide:hotel",
    link: "https://sajilohms.com",
    points: [
      "Worked across the React frontend and Node.js backend, building key user-facing features",
      "API integration, data handling and backend tasks for reservations, rooms and guests",
      "Collaborated with the team to take the product to production",
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "MySQL",
      "Docker",
    ],
  },
  {
    name: "SajiloRMS",
    tagline: "Restaurant management & POS",
    icon: "lucide:utensils-crossed",
    link: "https://sajilorms.com/",
    points: [
      "Built frontend modules for inventory, orders, billing, reporting and table management",
      "Tested, debugged and optimised performance for smooth restaurant operations",
      "Wrote the release notes and shipped the production release",
    ],
    stack: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Tailwind CSS",
      "Node.js",
      "Python",
    ],
  },
];

const education = [
  {
    degree:
      "Bachelor's in Computer Science & Information Technology (BSc CSIT)",
    school: "Padmakanya Multiple Campus · Tribhuvan University",
    years: "2021 – 2026",
    icon: "lucide:graduation-cap",
  },
  {
    degree: "+2 Science (Higher Secondary)",
    school: "Canvas International College",
    years: "2019 – 2022",
    icon: "lucide:book-open",
  },
];

const Experience = () => {
  return (
    <Section
      id="experience"
      background={
        <>
          <DotBackground />
          <GlowBlob className="-left-40 top-10" />
        </>
      }
    >
      <SectionHeading
        eyebrow="Experience & Education"
        title="Where I work"
        description="Building production SaaS products used by hotels and restaurants — backed by a degree in Computer Science & IT."
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="grid gap-10 lg:grid-cols-[280px_1fr]"
      >
        {/* role */}
        <div className="lg:pt-1">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-emerald-400">
              Current
            </span>
          </div>
          <h3 className="mt-3 text-xl font-semibold text-white">
            Full Stack Developer
          </h3>
          <a
            href="https://sajilosoftwares.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-white"
          >
            Sajilo Softwares
            <Icon icon="lucide:arrow-up-right" width="14" />
          </a>
          <p className="mt-4 text-sm leading-relaxed text-zinc-500">
            Since Aug 2024 — building the React interfaces and Node.js APIs that
            hotel and restaurant staff use every day. I also mentor frontend
            interns building our CRM app.
          </p>

          <div className="mt-8 border-t border-white/5 pt-6">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-zinc-500">
              Previously
            </p>
            <h4 className="mt-2 font-medium text-white">
              Intern ·{" "}
              <a
                href="https://www.careermandu.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 transition-colors hover:text-emerald-300"
              >
                Career Mandu
                <Icon icon="lucide:arrow-up-right" width="13" />
              </a>
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              Helped build Career Mandu, a career platform with AI-powered CV
              generation, CV analysis and a study-notes marketplace: responsive
              UIs, reusable components and frontend integration with backend
              APIs.
            </p>
          </div>
        </div>

        {/* products */}
        <div className="grid gap-4 md:grid-cols-2">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.08 }}
              viewport={{ once: true }}
            >
              <CardSpotlight className="h-full p-6">
                <div className="flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-400/10 text-emerald-400 ring-1 ring-emerald-400/20">
                        <Icon icon={p.icon} width="20" />
                      </span>
                      <div>
                        <h4 className="font-semibold text-white">{p.name}</h4>
                        <p className="text-sm text-zinc-500">{p.tagline}</p>
                      </div>
                    </div>
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${p.name}`}
                        className="rounded p-1 text-zinc-500 transition-colors hover:text-white"
                      >
                        <Icon icon="lucide:arrow-up-right" width="18" />
                      </a>
                    )}
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {p.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex gap-2.5 text-sm leading-relaxed text-zinc-400"
                      >
                        <Icon
                          icon="lucide:check"
                          width="16"
                          className="mt-0.5 shrink-0 text-emerald-400"
                        />
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-white/5 bg-zinc-800/40 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </CardSpotlight>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Education */}
      <motion.div
        id="education"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mt-16 grid scroll-mt-24 gap-10 border-t border-white/5 pt-16 lg:grid-cols-[280px_1fr]"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-emerald-400">
            Education
          </p>
          <h3 className="mt-3 text-xl font-semibold text-white">
            Academic background
          </h3>
        </div>

        <div className="space-y-4">
          {education.map((e) => (
            <CardSpotlight key={e.degree} className="p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-emerald-400/10 text-emerald-400 ring-1 ring-emerald-400/20">
                    <Icon icon={e.icon} width="22" />
                  </span>
                  <div>
                    <h4 className="font-semibold text-white">{e.degree}</h4>
                    <p className="mt-1 text-sm text-zinc-400">{e.school}</p>
                  </div>
                </div>
                <span className="shrink-0 self-start rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-zinc-400 sm:ml-4">
                  {e.years}
                </span>
              </div>
            </CardSpotlight>
          ))}
        </div>
      </motion.div>
    </Section>
  );
};

export default Experience;
