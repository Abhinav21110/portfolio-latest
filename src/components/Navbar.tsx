import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Awards", href: "#awards" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "nav-blur py-3" : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-mono text-teal text-lg font-bold tracking-wider hover:text-gold transition-colors duration-300 flex items-center gap-2"
          >
            <span className="text-gold">&gt;</span>
            <span className="gradient-text-teal">AG</span>
            <span className="text-muted-foreground text-sm font-normal ml-1">./portfolio</span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-mono text-muted-foreground hover:text-teal-bright transition-colors duration-200 relative group"
              >
                <span className="text-teal text-xs mr-1 opacity-60">//</span>
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-teal transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Social icons + mobile toggle */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Abhinav21110"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex text-muted-foreground hover:text-teal-bright transition-colors duration-200"
              title="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/abhinav-govind-00717b34b/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex text-muted-foreground hover:text-gold transition-colors duration-200"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <button
              className="md:hidden text-muted-foreground hover:text-teal-bright transition-colors p-1"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 w-72 z-40 glass-strong border-l border-teal/20 p-8 flex flex-col gap-6"
          >
            <div className="h-16" />
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.3 }}
                onClick={() => scrollTo(link.href)}
                className="text-left text-lg font-mono text-foreground hover:text-teal-bright transition-colors"
              >
                <span className="text-teal text-sm mr-2">0{i + 1}.</span>
                {link.label}
              </motion.button>
            ))}
            <div className="flex gap-4 mt-auto">
              <a href="https://github.com/Abhinav21110" target="_blank" rel="noopener noreferrer">
                <Github size={20} className="text-muted-foreground hover:text-teal-bright transition-colors" />
              </a>
              <a href="https://www.linkedin.com/in/abhinav-govind-00717b34b/" target="_blank" rel="noopener noreferrer">
                <Linkedin size={20} className="text-muted-foreground hover:text-gold transition-colors" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
