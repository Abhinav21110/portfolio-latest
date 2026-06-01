import { motion } from "framer-motion";
import { FadeUp } from "./AnimationWrappers";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

export const ContactFooter = () => {
  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-6">
        {/* Center glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-96 h-96 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(27,108,168,0.09) 0%, transparent 70%)" }} />
        </div>

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <FadeUp>
            <p className="section-label mb-3">Get In Touch</p>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-white">Let's </span>
              <span className="gradient-text-teal">Build</span>
              <span className="text-white"> Something</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-4 leading-relaxed">
              Open to freelance{" "}
              <span className="text-teal-bright">web development</span> and{" "}
              <span className="text-gold">application pentesting</span> projects.
            </p>
            <p className="text-sm font-mono text-muted-foreground/60 mb-12">
              Reach out — I respond fast.
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="flex flex-wrap gap-4 justify-center mb-12">
              <motion.a
                href="mailto:abhinavgovind43@gmail.com"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-sm text-white transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #1B6CA8, #0D4F7C)",
                  boxShadow: "0 0 25px rgba(27,108,168,0.35)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 40px rgba(27,108,168,0.6)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 25px rgba(27,108,168,0.35)";
                }}
              >
                <Mail size={16} />
                Send Email
                <ArrowUpRight size={14} className="opacity-70" />
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/abhinav-govind-00717b34b/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-sm text-gold border border-gold/40 hover:bg-gold/10 hover:border-gold hover:shadow-[0_0_25px_rgba(232,160,0,0.3)] transition-all duration-300"
              >
                <Linkedin size={16} />
                LinkedIn
              </motion.a>
            </div>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="flex gap-6 justify-center">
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
                  className="w-11 h-11 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-teal-bright hover:border-teal/40 hover:shadow-[0_0_14px_rgba(27,108,168,0.4)] transition-all duration-300 hover:scale-110"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-teal/10 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono text-sm text-muted-foreground">
            <span className="text-teal">&gt;</span>
            <span>Abhinav Govind</span>
            <span className="opacity-50">·</span>
            <span>2026</span>
          </div>
          <p className="text-xs font-mono text-muted-foreground/50 text-center">
            Built with React + TypeScript + Framer Motion · Design by Abhinav
          </p>
          <div className="flex gap-4 text-xs font-mono text-muted-foreground/50">
            <span className="text-green-400">●</span>
            <span>All systems operational</span>
          </div>
        </div>
      </footer>
    </>
  );
};
