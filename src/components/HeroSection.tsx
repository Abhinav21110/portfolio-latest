import { motion } from "framer-motion";
import { Github, Linkedin, ArrowDown, Mail } from "lucide-react";
import { ParticleField } from "./ParticleField";
import { TypewriterEffect } from "./TypewriterEffect";

const TYPEWRITER_WORDS = [
  "Full-Stack Developer",
  "Pentester",
  "AI Security Builder",
  "Open Source Contributor",
];

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Particle background */}
      <ParticleField />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(27, 108, 168, 0.12) 0%, transparent 70%)",
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(27,108,168,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(27,108,168,0.08) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
          </span>
          <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase">
            Available for opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-6xl md:text-8xl font-bold mb-4 leading-tight"
        >
          <span className="text-white">Abhinav</span>{" "}
          <span className="gradient-text-teal text-glow-teal">Govind</span>
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-2xl md:text-3xl font-mono mb-6 h-12 flex items-center justify-center"
        >
          <span className="text-teal-bright">
            {"{ "}
          </span>
          <TypewriterEffect
            words={TYPEWRITER_WORDS}
            className="text-gold mx-2"
          />
          <span className="text-teal-bright">
            {" }"}
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          I build web products and{" "}
          <span className="text-gold font-semibold">break them for fun.</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0 }}
          className="flex flex-wrap gap-4 justify-center mb-12"
        >
          <button
            onClick={() => scrollTo("projects")}
            className="relative px-8 py-3.5 rounded-lg font-semibold text-sm tracking-wide overflow-hidden group transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #1B6CA8, #0D4F7C)",
              boxShadow: "0 0 20px rgba(27,108,168,0.35)",
            }}
          >
            <span className="relative z-10 text-white flex items-center gap-2">
              View My Work
              <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
            </span>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(135deg, #2480C0, #1B6CA8)" }} />
          </button>

          <a
            href="https://www.linkedin.com/in/abhinav-govind-00717b34b/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-lg font-semibold text-sm tracking-wide border border-gold/40 text-gold hover:bg-gold/10 hover:border-gold hover:shadow-[0_0_20px_rgba(232,160,0,0.3)] transition-all duration-300"
          >
            Let's Connect
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="flex gap-5 justify-center"
        >
          {[
            { href: "https://github.com/Abhinav21110", icon: Github, label: "GitHub" },
            { href: "https://www.linkedin.com/in/abhinav-govind-00717b34b/", icon: Linkedin, label: "LinkedIn" },
            { href: "mailto:abhinavgovind43@gmail.com", icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              title={label}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-teal-bright hover:border-teal/40 transition-all duration-300 hover:scale-110"
            >
              <Icon size={17} />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.7 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-teal" />
        </motion.div>
      </motion.div>
    </section>
  );
};
