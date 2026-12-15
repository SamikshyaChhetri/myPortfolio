import { Icon } from "@iconify/react/dist/iconify.js";
import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { EMAIL } from "./SocialMedia";
import { GlowBlob } from "./ui/backgrounds";
import { CardSpotlight } from "./ui/card-spotlight";

const facts = [
  { icon: "lucide:map-pin", label: "Based in", value: "Lalitpur, Nepal" },
  {
    icon: "lucide:briefcase",
    label: "Currently",
    value: "Full Stack Developer at Sajilo Softwares",
  },
  {
    icon: "lucide:graduation-cap",
    label: "Studied",
    value: "BSc CSIT, Padmakanya Multiple Campus",
  },
  { icon: "lucide:mail", label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
];

const About = () => (
  <Section id="about" background={<GlowBlob className="-right-48 top-0" />}>
    <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
      <div>
        <SectionHeading eyebrow="About" title="A bit about me" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="-mt-6 space-y-4 text-base leading-relaxed text-zinc-400"
        >
          <p>
            I&apos;m a full stack developer based in Lalitpur, Nepal. Since
            August 2024 I&apos;ve been at{" "}
            <span className="text-white">Sajilo Softwares</span>, where I build
            the React frontend of{" "}
            <span className="text-white">SajiloRMS</span> — inventory, orders,
            billing, reporting and table management — and work across the
            frontend and Node.js backend of{" "}
            <span className="text-white">SajiloHMS</span>.
          </p>
          <p>
            I shipped the RMS production release and wrote its release notes,
            and I mentor frontend interns building our CRM app. I enjoy turning
            busy day-to-day workflows into interfaces that feel simple, and I
            keep building side projects to try out new ideas.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="lg:pt-10"
      >
        <CardSpotlight className="p-2">
          <ul className="divide-y divide-white/5">
            {facts.map((f) => (
              <li key={f.label} className="flex items-start gap-4 p-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-emerald-400/10 text-emerald-400 ring-1 ring-emerald-400/20">
                  <Icon icon={f.icon} width="18" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-zinc-500">
                    {f.label}
                  </p>
                  {f.href ? (
                    <a
                      href={f.href}
                      className="break-all text-sm text-white transition-colors hover:text-emerald-300"
                    >
                      {f.value}
                    </a>
                  ) : (
                    <p className="text-sm text-white">{f.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </CardSpotlight>
      </motion.div>
    </div>
  </Section>
);

export default About;
