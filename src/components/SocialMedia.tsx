import { Icon } from "@iconify/react/dist/iconify.js";

export const EMAIL = "samikshyabchhetri@gmail.com";
export const CV_PATH = "/samikshyaCV.pdf";
export const CV_FILENAME = "Samikshya-Baniya-Chhetri-CV.pdf";

export const socials = [
  {
    label: "Email",
    display: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: "lucide:mail",
  },
  {
    label: "GitHub",
    display: "GitHub",
    href: "https://github.com/SamikshyaChhetri",
    icon: "mdi:github",
  },
  {
    label: "LinkedIn",
    display: "LinkedIn",
    href: "https://www.linkedin.com/in/samikshya-b-chhetri-673935257/",
    icon: "mdi:linkedin",
  },
  {
    label: "X",
    display: "X",
    href: "https://x.com/Samuu_hehe",
    icon: "ri:twitter-x-fill",
  },
];

/** target/rel for a link: external pages open in a new tab, mailto does not */
export const linkProps = (href: string) =>
  href.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

const SocialMedia = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {socials.map((s) => (
        <a
          key={s.label}
          href={s.href}
          {...linkProps(s.href)}
          aria-label={s.label}
          title={s.label === "Email" ? EMAIL : s.label}
          className="grid h-10 w-10 place-items-center rounded-md border border-white/10 text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
        >
          <Icon icon={s.icon} width="20" height="20" />
        </a>
      ))}
    </div>
  );
};

export default SocialMedia;
