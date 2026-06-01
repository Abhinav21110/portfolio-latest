import { motion } from "framer-motion";
import { FadeUp, StaggerContainer, StaggerItem } from "./AnimationWrappers";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  status?: string;
  placeholder?: boolean;
  link?: string;
  github?: string;
  accent?: "teal" | "gold";
}

const PROJECTS: Project[] = [
  {
    title: "Letushack.com",
    description:
      "Cybersecurity education platform with a scalable network topology, hands-on hacking labs, and structured learning missions. Built the core infrastructure from the ground up.",
    tags: ["Network Infra", "Cybersecurity", "Education", "Next.js"],
    link: "https://letushack.com",
    accent: "teal",
    status: "Live",
  },
  {
    title: "Letithack",
    description:
      "Autonomous AI pentesting agent that performs self-directed vulnerability assessment and exploitation. Core developer — uses multi-agent orchestration for automated recon to exploitation chains.",
    tags: ["Agentic AI", "Python", "Pentesting", "MCP"],
    accent: "gold",
    status: "Active Dev",
  },
  {
    title: "Calico CNI Contributions",
    description:
      "Production-level open-source contributions to Tigera's container network interface used in enterprise Kubernetes deployments. Impacted real-world network policy enforcement at scale.",
    tags: ["Open Source", "Kubernetes", "Go", "CNI"],
    link: "https://github.com/projectcalico/calico",
    accent: "teal",
    status: "Open Source",
  },
  {
    title: "More Coming Soon...",
    description:
      "Always building. Check back for upcoming projects in offensive security tooling, AI-driven automation, and scalable web infrastructure.",
    tags: ["Stay Tuned"],
    placeholder: true,
    accent: "gold",
  },
];

const TAG_COLORS: Record<string, string> = {
  "Network Infra": "teal",
  Cybersecurity: "teal",
  Education: "gold",
  "Next.js": "teal",
  "Agentic AI": "gold",
  Python: "teal",
  Pentesting: "gold",
  MCP: "teal",
  "Open Source": "gold",
  Kubernetes: "teal",
  Go: "teal",
  CNI: "gold",
  "Stay Tuned": "gold",
};

export const ProjectsSection = () => {
  return (
    <section id="projects" className="relative py-32 px-6">
      {/* Right glow */}
      <div className="absolute right-0 top-1/3 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(232,160,0,0.06) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto">
        <FadeUp>
          <p className="section-label text-center mb-3">What I've Built</p>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="text-white">Featured </span>
            <span className="gradient-text-gold">Projects</span>
          </h2>
          <p className="text-center text-muted-foreground max-w-xl mx-auto mb-16 text-sm">
            Real products shipped. Real systems hardened. Real impact.
          </p>
        </FadeUp>

        <StaggerContainer staggerDelay={0.12} className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <StaggerItem key={i}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  const isTeal = project.accent === "teal";
  const color = isTeal ? "#1B6CA8" : "#E8A000";
  const colorBright = isTeal ? "#00B4D8" : "#FFD166";

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`project-card glass rounded-2xl p-7 border transition-all duration-500 flex flex-col h-full relative overflow-hidden group ${
        project.placeholder ? "border-dashed border-gold/20" : isTeal ? "border-teal/15 hover:border-teal/35" : "border-gold/15 hover:border-gold/35"
      }`}
      style={{
        boxShadow: project.placeholder
          ? "none"
          : `0 0 0 1px transparent, 0 4px 30px ${color}0D`,
      }}
    >
      {/* Hover glow overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{
          background: `radial-gradient(ellipse at top left, ${color}12 0%, transparent 60%)`,
          boxShadow: `inset 0 0 40px ${color}08`,
        }}
      />

      {/* Status badge */}
      {project.status && !project.placeholder && (
        <div className="absolute top-5 right-5">
          <span
            className="text-xs font-mono px-2 py-0.5 rounded-full border"
            style={{
              color: colorBright,
              borderColor: `${color}40`,
              background: `${color}12`,
            }}
          >
            {project.status}
          </span>
        </div>
      )}

      {/* Content */}
      <div className="flex-1">
        {project.placeholder ? (
          <div className="text-4xl mb-4 text-center">✦</div>
        ) : (
          <div
            className="w-10 h-0.5 mb-5 rounded-full"
            style={{ background: `linear-gradient(90deg, ${color}, ${colorBright})` }}
          />
        )}

        <h3
          className={`text-xl font-bold mb-3 ${project.placeholder ? "text-center text-muted-foreground" : "text-white"}`}
        >
          {project.title}
        </h3>
        <p className={`text-sm leading-relaxed mb-5 ${project.placeholder ? "text-muted-foreground/50 text-center" : "text-muted-foreground"}`}>
          {project.description}
        </p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.tags.map((tag) => {
          const tc = TAG_COLORS[tag] === "teal" ? "#1B6CA8" : "#E8A000";
          return (
            <span
              key={tag}
              className="text-xs font-mono px-2.5 py-1 rounded-md"
              style={{
                color: tc === "#1B6CA8" ? "#00B4D8" : "#FFD166",
                background: `${tc}14`,
                border: `1px solid ${tc}30`,
              }}
            >
              {tag}
            </span>
          );
        })}
      </div>

      {/* Links */}
      {!project.placeholder && (
        <div className="flex gap-3">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono transition-colors"
              style={{ color: colorBright }}
            >
              <ExternalLink size={13} />
              View Live
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-white transition-colors"
            >
              <Github size={13} />
              Source
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
};
