import { FadeUp } from "./AnimationWrappers";
import { MapPin, Mail, Phone, GraduationCap, Trophy } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="relative py-32 px-6">
      {/* Subtle side glow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(27,108,168,0.08) 0%, transparent 70%)" }} />

      <div className="max-w-6xl mx-auto">
        <FadeUp>
          <p className="section-label text-center mb-3">Who I Am</p>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-white">About </span>
            <span className="gradient-text-teal">Me</span>
          </h2>
        </FadeUp>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Bio card */}
          <FadeUp delay={0.15}>
            <div className="glass rounded-2xl p-8 h-full border border-teal/15 hover:border-teal/30 transition-all duration-500">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-teal/10 border border-teal/20 flex items-center justify-center">
                  <GraduationCap size={20} className="text-teal-bright" />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">Computer Science (AI/ML)</p>
                  <p className="text-xs text-muted-foreground font-mono">Neil Gogte Institute of Technology, Hyderabad</p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm a CS undergraduate specializing in{" "}
                <span className="text-teal-bright font-medium">AI/ML</span>, currently interning at{" "}
                <span className="text-gold font-medium">CyberParadigm</span> as a core developer.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Passionate about building full-stack web applications and securing them — I treat each app
                as both a product to ship and a target to pentest. The overlap between developer and attacker
                mindsets is where I thrive.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I believe the best security engineers are the ones who've built real systems and the best builders
                are the ones who know how attackers think.
              </p>
            </div>
          </FadeUp>

          {/* Info + achievement card */}
          <div className="flex flex-col gap-6">
            <FadeUp delay={0.25}>
              {/* Contact info */}
              <div className="glass rounded-2xl p-6 border border-teal/15 hover:border-teal/30 transition-all duration-500">
                <p className="font-mono text-xs text-teal uppercase tracking-widest mb-4">Contact Info</p>
                <div className="space-y-3">
                  {[
                    { icon: Mail, value: "abhinavgovind43@gmail.com", href: "mailto:abhinavgovind43@gmail.com" },
                    { icon: Phone, value: "+91 7569962859", href: "tel:+917569962859" },
                    { icon: MapPin, value: "Hyderabad, India", href: null },
                  ].map(({ icon: Icon, value, href }) => (
                    <div key={value} className="flex items-center gap-3 text-sm">
                      <Icon size={15} className="text-teal shrink-0" />
                      {href ? (
                        <a href={href} className="text-muted-foreground hover:text-teal-bright transition-colors">{value}</a>
                      ) : (
                        <span className="text-muted-foreground">{value}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.35}>
              {/* HTB achievement */}
              <div
                className="award-badge glass rounded-2xl p-6 border border-gold/25 hover:border-gold/50 transition-all duration-500"
                style={{ boxShadow: "0 0 30px rgba(232,160,0,0.05)" }}
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">🏆</div>
                  <div>
                    <p className="text-gold font-bold text-lg leading-tight">52nd Globally</p>
                    <p className="text-sm text-muted-foreground mt-1">HTB Global CyberSkills Benchmark CTF 2026</p>
                    <p className="font-mono text-xs text-teal/70 mt-2 tracking-wider">Project Nightfall</p>
                  </div>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.45}>
              {/* Quick stat pills */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "CTF Rank", value: "#52", sub: "Global HTB 2026" },
                  { label: "Stack", value: "Full", sub: "Dev + Security" },
                ].map(({ label, value, sub }) => (
                  <div key={label} className="glass rounded-xl p-4 border border-teal/10 text-center">
                    <p className="text-2xl font-bold gradient-text-teal">{value}</p>
                    <p className="text-xs font-semibold text-foreground mt-0.5">{label}</p>
                    <p className="text-xs text-muted-foreground">{sub}</p>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
};
