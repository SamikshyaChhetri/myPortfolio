import { Icon } from "@iconify/react/dist/iconify.js";
import Image from "next/image";
import { FC } from "react";
import type { Project } from "./Projects";
import { CardSpotlight } from "./ui/card-spotlight";

const ProjectsCard: FC<{ project: Project; compact?: boolean }> = ({
  project,
  compact = false,
}) => {
  const { name, desc, image, link, github, tags } = project;

  if (compact) {
    return (
      <CardSpotlight className="h-full" radius={240}>
        <div className="group flex h-full flex-col p-5">
          <div className="flex items-start justify-between gap-4">
            <h4 className="font-medium text-white">{name}</h4>
            <div className="flex shrink-0 gap-1 text-zinc-500">
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} source code`}
                className="rounded p-1 transition-colors hover:text-white"
              >
                <Icon icon="mdi:github" width="18" />
              </a>
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} live demo`}
                className="rounded p-1 transition-colors hover:text-white"
              >
                <Icon icon="lucide:arrow-up-right" width="18" />
              </a>
            </div>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{desc}</p>
          <div className="mt-auto pt-4">
            {tags.map((t) => (
              <span key={t} className="mr-2 font-mono text-xs text-zinc-500">
                {t}
              </span>
            ))}
          </div>
        </div>
      </CardSpotlight>
    );
  }

  return (
    <CardSpotlight className="h-full">
      <article className="group flex h-full flex-col">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="relative block aspect-[16/10] overflow-hidden border-b border-white/5 bg-zinc-900"
        >
          <Image
            src={image}
            alt={`${name} screenshot`}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </a>

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300"
              >
                {t}
              </span>
            ))}
          </div>
          <h3 className="text-lg font-semibold text-white">{name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{desc}</p>

          <div className="mt-auto flex items-center gap-5 pt-6 text-sm">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-emerald-300"
            >
              Live demo
              <Icon icon="lucide:arrow-up-right" width="16" />
            </a>
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
            >
              <Icon icon="mdi:github" width="16" />
              Source
            </a>
          </div>
        </div>
      </article>
    </CardSpotlight>
  );
};

export default ProjectsCard;
