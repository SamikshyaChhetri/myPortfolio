import { motion } from "framer-motion";
import ProjectsCard from "./ProjectsCard";
import { Section, SectionHeading } from "./Section";
import { TiltCard } from "./ui/3d-card";
import { DotBackground, GlowBlob } from "./ui/backgrounds";

export type Project = {
  name: string;
  desc: string;
  image: string;
  link: string;
  github: string;
  tags: string[];
};

const featured: Project[] = [
  {
    name: "Parking Management System",
    desc: "A full-featured system to manage parking slots efficiently, with entry logs, real-time space tracking and a user dashboard.",
    image: "/park.png",
    link: "https://parkify.samikshyachhetri.com.np/",
    github: "https://github.com/SamikshyaChhetri/Frontend-Parkit",
    tags: ["Full-stack", "Dashboard"],
  },
  {
    name: "Library Management System",
    desc: "A digital solution for managing library books, members and borrowing history in one place.",
    image: "/lms.png",
    link: "https://lms.samikshyachhetri.com.np/",
    github: "https://github.com/SamikshyaChhetri/library-management-system",
    tags: ["Full-stack", "CRUD"],
  },
  {
    name: "Recipe App",
    desc: "A clean, responsive recipe explorer with search and step-by-step cooking guides.",
    image: "/recipe.png",
    link: "https://recipe-app-nine-azure.vercel.app/",
    github: "https://github.com/SamikshyaChhetri/Recipe-app",
    tags: ["Frontend", "API"],
  },
];

const more: Project[] = [
  {
    name: "Expense Tracker",
    desc: "Track daily spending and manage a personal budget with a minimal interface.",
    image: "/expense.png",
    link: "https://samikshyachhetri.github.io/Expense-Tracker/",
    github: "https://github.com/SamikshyaChhetri/Expense-Tracker",
    tags: ["JavaScript"],
  },
  {
    name: "Tic Tac Toe",
    desc: "The classic game with a clean UI and smooth, responsive gameplay.",
    image: "/ttt.png",
    link: "https://tictactoe.samikshyachhetri.com.np/",
    github: "https://github.com/SamikshyaChhetri/TicTacToe-game",
    tags: ["Game"],
  },
  {
    name: "Hangman",
    desc: "An interactive word-guessing game built with vanilla JavaScript.",
    image: "/hangman.png",
    link: "https://samikshyachhetri.github.io/Hangman-game/",
    github: "https://github.com/SamikshyaChhetri/Hangman-game",
    tags: ["Game"],
  },
  {
    name: "Text Encryption",
    desc: "Encrypt and decrypt messages using basic cryptographic logic.",
    image: "/encryption.png",
    link: "https://samikshyachhetri.github.io/Encryption-Decryption/",
    github: "https://github.com/SamikshyaChhetri/Encryption-Decryption",
    tags: ["Utility"],
  },
  {
    name: "Calculator",
    desc: "A responsive calculator handling all basic arithmetic operations.",
    image: "/calc.png",
    link: "https://samikshyachhetri.github.io/Calculator/",
    github: "https://github.com/SamikshyaChhetri/Calculator",
    tags: ["Utility"],
  },
];

const Projects = () => {
  return (
    <Section
      id="projects"
      background={
        <>
          <DotBackground className="[mask-image:radial-gradient(ellipse_70%_40%_at_50%_30%,black_20%,transparent_85%)]" />
          <GlowBlob className="left-1/2 top-24 -translate-x-1/2" />
        </>
      }
    >
      <SectionHeading
        eyebrow="Projects"
        title="Personal projects"
        description="Side projects I've designed, built and deployed on my own."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            viewport={{ once: true }}
          >
            <TiltCard className="h-full">
              <ProjectsCard project={p} />
            </TiltCard>
          </motion.div>
        ))}
      </div>

      <h3 className="mb-6 mt-20 text-sm font-medium uppercase tracking-[0.15em] text-zinc-500">
        More projects
      </h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {more.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            viewport={{ once: true }}
          >
            <ProjectsCard project={p} compact />
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
