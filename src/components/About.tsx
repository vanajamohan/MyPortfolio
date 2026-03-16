import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Users, Building2, GitBranch, Shield } from "lucide-react";

const highlights = [
  { icon: Building2, text: "Government & enterprise projects including World Bank funded systems" },
  { icon: Shield, text: "VAPT compliance & security-first development practices" },
  { icon: Users, text: "Mentoring junior developers & leading frontend modules" },
  { icon: GitBranch, text: "Agile/Scrum practitioner — sprint planning & delivery" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="container max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left — visual card */}
          <div
            className={`transition-all duration-700 ${
              visible ? "animate-slide-left" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative">
              {/* Main card */}
              <div className="glass-card rounded-2xl p-8">
                {/* Avatar placeholder with initials */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-blue-400 flex items-center justify-center text-2xl font-black text-primary-foreground animate-pulse-glow">
                    VM
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-lg">Vanaja Mohan</h3>
                    <p className="text-primary text-sm font-medium">Full Stack Developer</p>
                    <p className="text-muted-foreground text-xs mt-1">Chennai, India</p>
                  </div>
                </div>

                {/* Info grid */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Experience", value: "6+ Years" },
                    { label: "Specialty", value: "MERN Stack" },
                    { label: "Domain", value: "Enterprise" },
                    { label: "Status", value: "🟢 Available" },
                  ].map((item) => (
                    <div key={item.label} className="bg-secondary/50 rounded-lg p-3">
                      <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                      <p className="text-sm font-semibold text-foreground">{item.value}</p>
                    </div>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="mt-6">
                  <p className="text-xs text-muted-foreground mb-3 uppercase tracking-widest">
                    Core Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["React.js", "Node.js", "Express.js", "MongoDB", "TypeScript"].map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 glass-card rounded-xl px-4 py-3 border border-primary/30 animate-float">
                <p className="text-xs text-muted-foreground">Currently at</p>
                <p className="text-sm font-bold text-primary">C-DAC Chennai</p>
              </div>
            </div>
          </div>

          {/* Right — text content */}
          <div
            className={`transition-all duration-700 delay-200 ${
              visible ? "animate-slide-right" : "opacity-0 translate-x-10"
            }`}
          >
            <span className="section-label">About Me</span>

            <h2 className="heading-lg text-foreground mt-4 mb-6">
              Crafting Digital Experiences{" "}
              <span className="text-gradient-blue">That Matter</span>
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a passionate <span className="text-foreground font-medium">Full Stack Developer</span> with
                over <span className="text-primary font-semibold">6 years of hands-on experience</span> in the
                complete Software Development Life Cycle — from requirement analysis and architecture to deployment
                and production support.
              </p>
              <p>
                My journey spans some of India's most critical software initiatives — including
                <span className="text-foreground font-medium"> World Bank funded government projects</span> at
                Anna University and <span className="text-foreground font-medium">defense sector systems</span> at
                C-DAC (Centre for Development of Advanced Computing), Chennai.
              </p>
              <p>
                Beyond code, I bring strong communication skills, a collaborative mindset, and experience
                mentoring junior developers and coordinating directly with clients to translate
                complex requirements into elegant, functional solutions.
              </p>
            </div>

            {/* Highlights */}
            <ul className="mt-8 space-y-3">
              {highlights.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">{text}</span>
                </li>
              ))}
            </ul>

            {/* Contact quick info */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="mailto:Vanajamohan771997@gmail.com"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-primary" />
                Vanajamohan771997@gmail.com
              </a>
              <a
                href="tel:+919514196603"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-primary" />
                +91 9514196603
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
