import { FadeUp, StaggerContainer, StaggerItem } from "./AnimationWrappers";

interface SkillGroup {
  category: string;
  icon: string;
  color: "teal" | "gold";
  skills: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Security",
    icon: "🛡️",
    color: "gold",
    skills: [
      "Penetration Testing",
      "Network Security",
      "Offensive Security",
      "CTF",
      "Web App Security",
      "Vulnerability Assessment",
    ],
  },
  {
    category: "AI / Agents",
    icon: "🤖",
    color: "teal",
    skills: [
      "Agentic AI",
      "RAG",
      "MCP",
      "Multi-agent Orchestration",
      "LLM Integration",
    ],
  },
  {
    category: "DevOps",
    icon: "⚙️",
    color: "teal",
    skills: [
      "Kubernetes",
      "Docker",
      "Container Networking",
      "Calico CNI",
      "eBPF",
    ],
  },
  {
    category: "Dev",
    icon: "💻",
    color: "gold",
    skills: [
      "Python",
      "Node.js",
      "Next.js",
      "React.js",
      "TypeScript",
      "Full Stack",
      "Git",
      "REST APIs",
    ],
  },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="relative py-32 px-6">
      {/* Left glow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(27,108,168,0.07) 0%, transparent 70%)" }} />

      <div className="max-w-6xl mx-auto">
        <FadeUp>
          <p className="section-label text-center mb-3">Tech Arsenal</p>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-white">Skills & </span>
            <span className="gradient-text-teal">Expertise</span>
          </h2>
        </FadeUp>

        <div className="grid md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, gi) => {
            const isTeal = group.color === "teal";
            const color = isTeal ? "#1B6CA8" : "#E8A000";
            const colorBright = isTeal ? "#00B4D8" : "#FFD166";

            return (
              <FadeUp key={group.category} delay={gi * 0.12}>
                <div
                  className="glass rounded-2xl p-7 border transition-all duration-500 hover:scale-[1.01]"
                  style={{
                    borderColor: `${color}25`,
                    boxShadow: `0 4px 30px ${color}08`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = `${color}50`;
                    (e.currentTarget as HTMLDivElement).style.boxShadow = `0 4px 40px ${color}18`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = `${color}25`;
                    (e.currentTarget as HTMLDivElement).style.boxShadow = `0 4px 30px ${color}08`;
                  }}
                >
                  {/* Category header */}
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-2xl">{group.icon}</span>
                    <div>
                      <p className="font-bold text-white text-base">{group.category}</p>
                      <div
                        className="h-0.5 w-8 rounded-full mt-1"
                        style={{ background: `linear-gradient(90deg, ${color}, ${colorBright})` }}
                      />
                    </div>
                  </div>

                  {/* Skill chips */}
                  <StaggerContainer staggerDelay={0.06} className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <StaggerItem key={skill}>
                        <span
                          className="skill-chip inline-block px-3 py-1.5 rounded-md text-xs font-mono cursor-default select-none border"
                          style={{
                            color: colorBright,
                            background: `${color}12`,
                            borderColor: `${color}28`,
                          }}
                        >
                          {skill}
                        </span>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
};
