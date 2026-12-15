import SocialMedia from "./SocialMedia";

const Footer = () => (
  <footer className="border-t border-white/5 px-5 py-10 sm:px-8">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
      <p className="text-sm text-zinc-500">
        © {new Date().getFullYear()} Samikshya Baniya Chhetri. Built with
        Next.js &amp; Tailwind CSS.
      </p>
      <SocialMedia />
    </div>
  </footer>
);

export default Footer;
