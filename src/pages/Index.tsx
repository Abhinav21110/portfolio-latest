import { ShaderAnimation } from "@/components/ui/shader-animation";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { MovingBorderButton } from "@/components/ui/moving-border";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import DisplayCards from "@/components/ui/display-cards";
import { NavBar } from "@/components/ui/tubelight-navbar";
import { TextEffect } from "@/components/ui/text-effect";
import { GitHubContributions } from "@/components/ui/github-contributions";
import { Github, Linkedin, Mail, Code2, Briefcase, Heart, Keyboard, Music, Server, Database, Cloud, Palette, Layout, Smartphone, Home, User, FolderOpen, Phone, Lightbulb, Sparkles } from "lucide-react";

const Index = () => {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => scrollToSection('all-projects');

  const navItems = [
    { name: 'Home', url: '#hero', icon: Home },
    { name: 'About', url: '#about', icon: User },
    { name: 'Skills', url: '#skills', icon: Code2 },
    { name: 'GitHub', url: '#github', icon: Github },
    { name: 'Projects', url: '#featured-projects', icon: FolderOpen },
    { name: 'Passions', url: '#passions', icon: Music },
    { name: 'Contact', url: '#contact', icon: Phone }
  ];

  // Sample data - you can replace this with your actual data
  const skills = [
    {
      icon: <Code2 className="size-4 text-primary" />,
      title: "JavaScript",
      description: "Modern web development",
      date: "Expert Level",
      titleClassName: "text-primary",
      className: "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
    },
    {
      icon: <Server className="size-4 text-primary" />,
      title: "Machine Learning",
      description: "AI/ML project experience",
      date: "Advanced",
      titleClassName: "text-primary",
      className: "[grid-area:stack] translate-x-16 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
    },
    {
      icon: <Layout className="size-4 text-primary" />,
      title: "Mastering CSS Frameworks",
      description: "TailwindCSS & more",
      date: "Proficient",
      titleClassName: "text-primary",
      className: "[grid-area:stack] translate-x-32 translate-y-20 hover:translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
    },
    {
      icon: <Code2 className="size-4 text-primary" />,
      title: "TypeScript",
      description: "Strongly typed JavaScript",
      date: "Advanced",
      titleClassName: "text-primary",
      className: "[grid-area:stack] translate-x-48 translate-y-32 hover:translate-y-20 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
    },
    {
      icon: <Briefcase className="size-4 text-primary" />,
      title: "Full Stack Development",
      description: "End-to-end solutions",
      date: "Proficient",
      titleClassName: "text-primary",
      className: "[grid-area:stack] translate-x-64 translate-y-40 hover:translate-y-28 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
    },
  ];

  const projectsPreview = [
    {
      icon: <Briefcase className="size-4 text-accent" />,
      title: "CropCare",
      description: "A crop advisory system",
      date: "2025",
      titleClassName: "text-accent",
      className: "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0 cursor-pointer",
      onClick: () => scrollToSection('cropcare'),
    },
    {
      icon: <Briefcase className="size-4 text-accent" />,
      title: "Guardian AI",
      description: "AI/ML phishing prevention",
      date: "2025",
      titleClassName: "text-accent",
      className: "[grid-area:stack] translate-x-16 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0 cursor-pointer",
      onClick: () => scrollToSection('guardian-ai'),
    },
    {
      icon: <Briefcase className="size-4 text-accent" />,
      title: "Doctor's Portfolio",
      description: "A modern web portfolio",
      date: "2025",
      titleClassName: "text-accent",
      className: "[grid-area:stack] translate-x-32 translate-y-20 hover:translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0 cursor-pointer",
      onClick: () => scrollToSection('portfolio-for-doctor'),
    },
    {
      icon: <Briefcase className="size-4 text-accent" />,
      title: "FRA Record Digitizer",
      description: "Digitizing official records",
      date: "2025",
      titleClassName: "text-accent",
      className: "[grid-area:stack] translate-x-48 translate-y-32 hover:translate-y-20 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0 cursor-pointer",
      onClick: () => scrollToSection('fra-record-digitizer'),
    },
  ];

  const allProjects = [
    {
      title: "CropCare",
      description: "A crop advisory system for small and marginal farmers.",
      image: "/cropcare.png",
      tech: ["React 18", "Vite", "Tailwind CSS", "JS"],
      year: "2025",
      link: "https://crop-advisory.vercel.app/"
    },
    {
      title: "Guardian AI",
      description: "An AI/ML project to prevent phishing.",
      image: "/guardian-ai.png",
      tech: ["React 18", "Vite", "Tailwind CSS", "JS"],
      year: "2025",
      link: "https://guardian-ml.vercel.app/"
    },
    {
      title: "Portfolio for Doctor",
      description: "A modern and responsive portfolio website for a medical professional.",
      image: "/doctor-portfolio.png",
      tech: ["React 18", "Vite", "Tailwind CSS", "JS"],
      year: "2025",
      link: "https://doc21110.vercel.app/"
    },
    {
      title: "FRA Record Digitizer",
      description: "A website for digitizing Forest Rights Act records.",
      image: "/FRA-records-dizitizer.png",
      tech: ["React 18", "Vite", "Tailwind CSS", "JS"],
      year: "2025",
      link: "https://fra-digital-atlas.vercel.app/"
    },
  ];

  return (
    <div className="relative min-h-screen">
      <ShaderAnimation />
      <NavBar items={navItems} />
      
      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center px-4">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <ScrollReveal>
            <TextEffect 
              per='char' 
              preset='blur'
              as='h1'
              className="text-7xl md:text-8xl font-bold text-primary"
            >
              Abhinav Govind
            </TextEffect>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <TextEffect
              per='word'
              preset='slide'
              delay={0.3}
              className="text-2xl md:text-3xl text-muted-foreground"
            >
              Full Stack Developer & Creative Technologist
            </TextEffect>
          </ScrollReveal>
          
          <ScrollReveal delay={0.4}>
            <TextEffect
              per='word'
              preset='fade'
              delay={0.5}
              className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Developing elegant solutions through code, design, and innovation. Focused on building meaningful and effective user experiences.
            </TextEffect>
          </ScrollReveal>
          
          <ScrollReveal delay={0.6}>
            <div className="flex flex-wrap gap-4 justify-center items-center pt-8">
              <MovingBorderButton
                borderRadius="1.75rem"
                className="bg-card/80 border-border text-foreground px-8"
                onClick={() => scrollToSection('featured-projects')}
              >
                View Projects
              </MovingBorderButton>
              <MovingBorderButton
                borderRadius="1.75rem"
                className="bg-card/80 border-border text-foreground px-8"
                onClick={() => scrollToSection('contact')}
              >
                Contact Me
              </MovingBorderButton>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.8}>
            <div className="flex gap-6 justify-center pt-8">
              <a href="https://github.com/Abhinav21110" target="_blank" rel="noopener noreferrer" 
                 className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/abhinav-govind-00717b34b/" target="_blank" rel="noopener noreferrer"
                 className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:abhinavgovind43@gmail.com"
                 className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 px-4">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <TextEffect 
              per='word' 
              preset='slide'
              as='h2'
              className="text-5xl md:text-6xl font-bold text-center mb-16 text-primary"
            >
              About Me
            </TextEffect>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <div className="bg-card/40 backdrop-blur-xl border border-border rounded-2xl p-8 md:p-12">
              <TextEffect
                per='word'
                preset='fade'
                className="text-lg text-muted-foreground leading-relaxed mb-6"
              >
                I'm Abhinav Govind, a second-year B.Tech CSE (AI/ML) student at Neil Gogte Institute of Technology. As a full-stack developer, I specialize in creating seamless digital experiences with a focus on clean, efficient code and modern web technologies.
              </TextEffect>
              <TextEffect
                per='word'
                preset='fade'
                delay={0.3}
                className="text-lg text-muted-foreground leading-relaxed"
              >
                When I'm not coding, you'll find me exploring my creative passions, like expressing myself through music. I believe that creativity in one area fuels innovation in others.
              </TextEffect>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative py-32 px-4">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <TextEffect 
              per='word' 
              preset='fade'
              as='h2'
              className="text-5xl md:text-6xl font-bold text-center mb-16 text-primary"
            >
              Technical Skills
            </TextEffect>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <div className="flex justify-center">
              <DisplayCards cards={skills} />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* GitHub Section */}
      <GitHubContributions username="Abhinav21110" />

      {/* Projects Section */}
      <section id="featured-projects" className="relative py-32 px-4">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <TextEffect 
              per='word' 
              preset='scale'
              as='h2'
              className="text-5xl md:text-6xl font-bold text-center mb-16 text-accent"
            >
              Featured Projects
            </TextEffect>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <div className="flex justify-center">
              <DisplayCards cards={projectsPreview} />
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={0.4}>
            <div className="text-center mt-32">
              <MovingBorderButton
                borderRadius="1.75rem"
                className="bg-card/80 border-border text-foreground px-8"
                onClick={scrollToProjects}
              >
                View All Projects
              </MovingBorderButton>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* All Projects Section */}
      <section id="all-projects" className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto">
          {allProjects.map((project, index) => (
            <div key={index} id={project.title.replace(/\s+/g, '-').toLowerCase()}>
            <ContainerScroll
              titleComponent={
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-4">
                    <TextEffect
                      per='char'
                      preset='blur'
                      as='h3'
                      className="text-4xl md:text-6xl font-bold text-primary"
                    >
                      {project.title}
                    </TextEffect>
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      (Live Demo)
                    </a>
                  </div>
                  <TextEffect
                    per='word'
                    preset='blur'
                    delay={0.2}
                    className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
                  >
                    {project.description}
                  </TextEffect>
                  <div className="flex flex-wrap gap-3 justify-center pt-4">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm text-primary">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground/70">{project.year}</p>
                </div>
              }
            >
              <img
                src={project.image}
                alt={project.title}
                className="mx-auto rounded-2xl object-cover h-full w-full object-center"
              />
            </ContainerScroll>
            </div>
          ))}
        </div>
      </section>

      {/* Passions Section */}
      <section id="passions" className="relative py-32 px-4">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <TextEffect 
              per='word' 
              preset='blur'
              as='h2'
              className="text-5xl md:text-6xl font-bold text-center mb-16 text-primary"
            >
              Other Passions
            </TextEffect>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 gap-8 mt-16">
            <ScrollReveal delay={0.2}>
              <div className="bg-card/40 backdrop-blur-xl border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:scale-105">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-primary/10 rounded-xl">
                    <Keyboard className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-3xl font-bold text-primary">Electronic Keyboard</h3>
                </div>
                <TextEffect
                  per='word'
                  preset='fade'
                  className="text-muted-foreground leading-relaxed"
                >
                  I've been learning the electronic keyboard for the past 10 years and have completed my Grade 6 through Trinity College London. I have also composed two songs:
                </TextEffect>
                <div className="space-y-4 mt-4">
                  <div>
                    <p className="text-primary font-semibold">Auroral Beams</p>
                    <audio controls src="/Auroral_beams.mpeg" className="w-full" />
                  </div>
                  <div>
                    <p className="text-primary font-semibold">IDK the name</p>
                    <audio controls src="/idk_the_name.mpeg" className="w-full" />
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="bg-card/40 backdrop-blur-xl border border-border rounded-2xl p-8 hover:border-accent/50 transition-all duration-300 hover:scale-105">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-accent/10 rounded-xl">
                    <Music className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-3xl font-bold text-accent">Singing</h3>
                </div>
                <TextEffect
                  per='word'
                  preset='fade'
                  className="text-muted-foreground leading-relaxed"
                >
                  Music has always been a vital part of my life. Singing allows me to express emotions and connect with others in ways that transcend words. Whether it's exploring different genres or perfecting vocal techniques, music fuels my creativity and brings balance to my technical pursuits.
                </TextEffect>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <TextEffect 
              per='word' 
              preset='slide'
              as='h2'
              className="text-5xl md:text-6xl font-bold mb-8 text-primary"
            >
              Let's Connect
            </TextEffect>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <TextEffect
              per='word'
              preset='slide'
              delay={0.2}
              className="text-xl text-muted-foreground mb-12"
            >
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </TextEffect>
          </ScrollReveal>
          
          <ScrollReveal delay={0.4}>
            <MovingBorderButton
              borderRadius="1.75rem"
              className="bg-card/80 border-border text-foreground px-12 text-xl"
              onClick={() => window.location.href = 'mailto:abhinavgovind43@gmail.com'}
            >
              Get In Touch
            </MovingBorderButton>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 border-t border-border/50">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-muted-foreground">
            © 2025 Abhinav Govind. All rights reserved.👌😁
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
