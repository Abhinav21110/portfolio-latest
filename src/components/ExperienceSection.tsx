import { FadeUp, StaggerContainer, StaggerItem } from "./AnimationWrappers";
import { Calendar, MapPin, ExternalLink } from "lucide-react";

const TECH_STACK = ["Python", "Node.js", "Next.js", "React.js", "Kubernetes", "Docker"];

const HIGHLIGHTS = [
  "Architected core network topology for Letushack.com, a scalable cybersecurity education platform",
  "Core developer on Letithack — an autonomous AI-driven pentesting agent for vulnerability assessment and automated exploitation",
  "Contributed to Calico (Tigera's CNI) open-source codebase, impacting enterprise Kubernetes environments",
  "Designed hands-on cybersecurity learning missions and scenario labs",
  "Team ranked 52nd globally in HTB Global CyberSkills Benchmark 2026",
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeUp>
          <p className="section-label text-center mb-3">Work History</p>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-white">Experience</span>
          </h2>
        </FadeUp>

        <FadeUp delay={0.15}>
          <div className="relative pl-8">
            {/* Timeline line */}
            <div className="timeline-line rounded-full" />

            {/* Timeline dot */}
            <div className="absolute -left-[5px] top-0 w-3 h-3 rounded-full bg-teal border-2 border-navy"
              style={{ boxShadow: "0 0 10px rgba(27,108,168,0.7)" }} />

            <div className="glass rounded-2xl border border-teal/20 hover:border-teal/40 transition-all duration-500 p-8"
              style={{ boxShadow: "0 4px 40px rgba(27,108,168,0.08)" }}>

              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white">Software Developer Intern</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-gold font-semibold text-lg">CyberParadigm</span>
                    <a
                      href="https://letushack.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal hover:text-teal-bright transition-colors"
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 text-xs font-mono text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={12} className="text-teal" />
                    <span>Oct 2025 – Present</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={12} className="text-teal" />
                    <span>Hyderabad, India</span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Active
                  </span>
                </div>
              </div>

              {/* Highlights */}
              <StaggerContainer staggerDelay={0.07} className="space-y-3 mb-7">
                {HIGHLIGHTS.map((h, i) => (
                  <StaggerItem key={i}>
                    <div className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="text-teal mt-0.5 shrink-0 font-mono text-xs">▶</span>
                      <span className="leading-relaxed">{h}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              {/* Tech stack */}
              <div>
                <p className="font-mono text-xs text-teal uppercase tracking-widest mb-3">Stack Used</p>
                <div className="flex flex-wrap gap-2">
                  {TECH_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="skill-chip px-3 py-1 rounded-md text-xs font-mono bg-teal/8 border border-teal/20 text-teal-bright"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};
