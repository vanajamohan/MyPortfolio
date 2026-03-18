import { useEffect, useState } from "react";
import { ArrowDown, Github, Linkedin, Mail, Phone } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const roles = [
  "Full Stack Developer",
  "MERN Stack Specialist",
  "React.js Expert",
  "Node.js Engineer",
];

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = deleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplayText(current.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
        if (charIndex + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        setDisplayText(current.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
        if (charIndex - 1 === 0) {
          setDeleting(false);
          setRoleIndex((i) => (i + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />

      {/* Animated grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(hsl(213 94% 58% / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(213 94% 58% / 0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl animate-float" />
      <div
        className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full blur-3xl animate-float"
        style={{ background: "hsl(230 80% 65% / 0.05)", animationDelay: "2s" }}
      />

      {/* Content */}
      <div className="relative z-10 container max-w-6xl mx-auto px-6 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Available for new opportunities
          </div>

          {/* Name */}
          <h1 className="animate-fade-up delay-100 heading-xl text-foreground mb-4">
            Hi, I'm{" "}
            <span className="text-gradient-blue">Vanaja Mohan</span>
          </h1>

          {/* Typing role */}
          <div className="animate-fade-up delay-200 flex items-center gap-2 mb-6">
            <span className="text-xl md:text-2xl font-mono text-muted-foreground">
              &gt;{" "}
            </span>
            <span className="text-xl md:text-3xl font-semibold text-primary font-mono">
              {displayText}
            </span>
            <span className="cursor-blink text-xl md:text-3xl text-primary font-mono">|</span>
          </div>

          {/* Tagline */}
          <p className="animate-fade-up delay-300 text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl">
            Building{" "}
            <span className="text-foreground font-medium">scalable, secure,</span> and{" "}
            <span className="text-foreground font-medium">high-performance</span> web
            applications using modern technologies. 6+ years crafting enterprise & government
            solutions.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-up delay-400 flex flex-wrap gap-4 mb-12">
            <button
              onClick={() => scrollToSection("projects")}
              className="btn-primary px-8 py-3.5 rounded-xl text-base font-semibold relative z-10"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="btn-outline-blue px-8 py-3.5 rounded-xl text-base font-semibold"
            >
              Contact Me
            </button>
          </div>

          {/* Social links */}
          <div className="animate-fade-up delay-500 flex items-center gap-4">
            <span className="text-xs text-muted-foreground tracking-widest uppercase">
              Connect
            </span>
            <div className="h-px flex-1 max-w-[60px] bg-border" />
            {[
              { icon: Github, href: "https://github.com/vanajamohan", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/vanaja-mohan-818688124", label: "LinkedIn" },
              { icon: Mail, href: "mailto:Vanajamohan771997@gmail.com", label: "Email" },
              { icon: Phone, href: "tel:+919514196603", label: "Phone" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-10 h-10 rounded-lg border border-border hover:border-primary/60 flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-200 hover:bg-primary/10"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="animate-fade-up delay-600 mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl">
          {[
            { value: "6+", label: "Years Experience" },
            { value: "15+", label: "Projects Delivered" },
            { value: "3", label: "Enterprise Orgs" },
            { value: "100%", label: "Commitment" },
          ].map((stat) => (
            <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
              <div className="text-2xl font-black text-gradient-blue">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollToSection("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown className="w-4 h-4" />
      </button>
    </section>
  );
}
