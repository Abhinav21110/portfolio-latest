import { FadeUp, StaggerContainer, StaggerItem } from "./AnimationWrappers";

interface Award {
  emoji: string;
  title: string;
  subtitle: string;
  type: "trophy" | "cert" | "event";
}

const AWARDS: Award[] = [
  {
    emoji: "🏆",
    title: "52nd Globally — HTB Global CyberSkills Benchmark CTF 2026",
    subtitle: "Project Nightfall · Hack The Box",
    type: "trophy",
  },
  {
    emoji: "🥈",
    title: "1st Runner-up — CyberCongress Hackathon",
    subtitle: "GCET · Competitive Cybersecurity Hackathon",
    type: "trophy",
  },
  {
    emoji: "🎓",
    title: "Cybersecurity Workshops — Conducted across 3 Colleges",
    subtitle: "Hands-on offensive security training & CTF workshops",
    type: "event",
  },
  {
    emoji: "📜",
    title: "Certified Calico Operator: Level 1",
    subtitle: "Tigera · Container Networking & Security",
    type: "cert",
  },
  {
    emoji: "📜",
    title: "Certified Calico Operator: eBPF",
    subtitle: "Tigera · Extended Berkeley Packet Filter",
    type: "cert",
  },
];

export const AwardsSection = () => {
  return (
    <section id="awards" className="relative py-32 px-6">
      {/* Right glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(232,160,0,0.07) 0%, transparent 70%)" }} />

      <div className="max-w-4xl mx-auto">
        <FadeUp>
          <p className="section-label text-center mb-3">Recognition</p>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-white">Awards & </span>
            <span className="gradient-text-gold">Certifications</span>
          </h2>
        </FadeUp>

        <StaggerContainer staggerDelay={0.1} className="space-y-4">
          {AWARDS.map((award, i) => {
            const isTrophy = award.type === "trophy";
            const isCert = award.type === "cert";
            const color = isTrophy ? "#E8A000" : isCert ? "#1B6CA8" : "#1B6CA8";
            const colorBright = isTrophy ? "#FFD166" : "#00B4D8";

            return (
              <StaggerItem key={i}>
                <div
                  className="award-badge glass rounded-xl p-6 flex items-start gap-5 border transition-all duration-500 group hover:scale-[1.01]"
                  style={{
                    borderColor: `${color}20`,
                    boxShadow: `0 4px 20px ${color}06`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = `${color}45`;
                    (e.currentTarget as HTMLDivElement).style.boxShadow = `0 4px 30px ${color}18`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = `${color}20`;
                    (e.currentTarget as HTMLDivElement).style.boxShadow = `0 4px 20px ${color}06`;
                  }}
                >
                  <div
                    className="text-3xl w-14 h-14 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${color}14` }}
                  >
                    {award.emoji}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white text-base leading-snug mb-1">{award.title}</p>
                    <p className="text-xs font-mono" style={{ color: colorBright }}>{award.subtitle}</p>
                  </div>
                  <div
                    className="shrink-0 px-2.5 py-1 rounded-md text-xs font-mono border capitalize"
                    style={{
                      color: colorBright,
                      borderColor: `${color}30`,
                      background: `${color}10`,
                    }}
                  >
                    {award.type}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
};
