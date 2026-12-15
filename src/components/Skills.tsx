import { Icon } from "@iconify/react/dist/iconify.js";
import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { GlowBlob, GridBackground } from "./ui/backgrounds";
import { CardSpotlight } from "./ui/card-spotlight";

type Skill = { name: string; icon: string };

const groups: { title: string; icon: string; skills: Skill[] }[] = [
  {
    title: "Languages",
    icon: "lucide:code-2",
    skills: [
      { name: "TypeScript", icon: "skill-icons:typescript" },
      { name: "JavaScript", icon: "skill-icons:javascript" },
      { name: "HTML", icon: "skill-icons:html" },
      { name: "CSS", icon: "skill-icons:css" },
      { name: "C", icon: "skill-icons:c" },
      { name: "C++", icon: "skill-icons:cpp" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    icon: "lucide:layers",
    skills: [
      { name: "React", icon: "skill-icons:react-dark" },
      { name: "Next.js", icon: "skill-icons:nextjs-dark" },
      { name: "Express", icon: "skill-icons:expressjs-dark" },
      { name: "Node.js", icon: "skill-icons:nodejs-dark" },
      { name: "Tailwind CSS", icon: "skill-icons:tailwindcss-dark" },
      { name: "MUI", icon: "skill-icons:materialui-dark" },
      { name: "Vite", icon: "skill-icons:vite-dark" },
      { name: "Bootstrap", icon: "skill-icons:bootstrap" },
      { name: "shadcn/ui", icon: "simple-icons:shadcnui" },
    ],
  },
  {
    title: "Databases & ORM",
    icon: "lucide:database",
    skills: [
      { name: "MySQL", icon: "skill-icons:mysql-dark" },
      { name: "MongoDB", icon: "skill-icons:mongodb" },
      { name: "Prisma", icon: "skill-icons:prisma" },
    ],
  },
  {
    title: "Hosting & Cloud",
    icon: "lucide:cloud",
    skills: [
      { name: "Vercel", icon: "skill-icons:vercel-dark" },
      { name: "Render", icon: "simple-icons:render" },
      { name: "Cloudflare", icon: "devicon:cloudflare" },
      { name: "Netlify", icon: "material-icon-theme:netlify-light" },
    ],
  },
  {
    title: "Tools",
    icon: "lucide:wrench",
    skills: [
      { name: "Git", icon: "skill-icons:git" },
      { name: "GitHub", icon: "mdi:github" },
      { name: "Zod", icon: "logos:zod" },
      { name: "ESLint", icon: "devicon:eslint" },
      { name: "Nodemon", icon: "devicon:nodemon" },
      { name: "Figma", icon: "logos:figma" },
      { name: "Canva", icon: "devicon:canva" },
    ],
  },
];

const Skills = () => {
  return (
    <Section
      id="skills"
      background={
        <>
          <GridBackground />
          <GlowBlob className="-right-40 bottom-0" />
        </>
      }
    >
      <SectionHeading
        eyebrow="Skills"
        title="Tools I work with"
        description="A practical stack for building, shipping and maintaining modern web applications end to end."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            viewport={{ once: true }}
            className={g.skills.length > 7 ? "lg:col-span-2" : ""}
          >
            <CardSpotlight className="h-full p-6">
              <div className="mb-5 flex items-center gap-2.5 text-sm font-medium text-white">
                <Icon icon={g.icon} width="18" className="text-emerald-400" />
                {g.title}
              </div>
              <ul className="flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li
                    key={s.name}
                    className="flex items-center gap-2 rounded-md border border-white/5 bg-zinc-800/40 px-3 py-1.5 text-sm text-zinc-300"
                  >
                    <Icon icon={s.icon} width="16" height="16" />
                    {s.name}
                  </li>
                ))}
              </ul>
            </CardSpotlight>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
