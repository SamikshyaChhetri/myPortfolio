"use client";
import About from "@/components/About";
import { Contact } from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Home from "@/components/Home";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "framer-motion";

const queryClient = new QueryClient();

const page = () => {
  return (
    <QueryClientProvider client={queryClient}>
      {/* framer-motion skips movement for visitors who prefer reduced motion */}
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen w-full bg-zinc-950 text-zinc-100">
          <Header />
          <main className="relative">
            <Home />
            <About />
            <Experience />
            <Skills />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </QueryClientProvider>
  );
};

export default page;
