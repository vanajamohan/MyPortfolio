import { useEffect, useRef, useState } from "react";
import { Monitor, Server, Database, Wrench } from "lucide-react";

const skillGroups = [
  {
    icon: Monitor,
    title: "Frontend",
    color: "from-blue-500 to-cyan-400",
    skills: [
      { name: "React.js", level: 95 },
      { name: "JavaScript", level: 92 },
      { name: "TypeScript", level: 80 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "Redux", level: 82 },
      { name: "Angular", level: 70 },
      { name: "React Hooks", level: 93 },
      { name: "Context API", level: 88 },
    ],
  },
  {
    icon: Server,
    title: "Backend",
    color: "from-indigo-500 to-blue-500",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 92 },
      { name: "REST APIs", level: 95 },
      { name: "CRUD Operations", level: 95 },
    ],
  },
  {
    icon: Database,
    title: "Database",
    color: "from-violet-500 to-indigo-500",
    skills: [
      { name: "MongoDB", level: 90 },
      { name: "Mongoose", level: 88 },
      { name: "PostgreSQL", level: 72 },
      { name: "SQL", level: 75 },
    ],
  },
  {
    icon: Wrench,
    title: "Tools & DevOps",
    color: "from-sky-500 to-blue-400",
    skills: [
      { name: "Git / GitHub", level: 92 },
      { name: "Chrome DevTools", level: 88 },
      { name: "Debugging", level: 90 },
      { name: "Agile / Scrum", level: 85 },
    ],
  },
];

function SkillBar({ name, level, visible }: { name: string; level: number; visible: boolean }) {
  return (
    <div className="group">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs text-primary font-semibold">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: visible ? `${level}%` : "0%",
            background: "linear-gradient(90deg, hsl(213 94% 58%), hsl(195 90% 70%))",
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 to-transparent pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label mx-auto justify-center mb-4">Technical Skills</span>
          <h2 className="heading-lg text-foreground mt-4">
            My <span className="text-gradient-blue">Technology Stack</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            6+ years of professional experience with modern web technologies and frameworks
          </p>
        </div>

        {/* Skill groups grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group, gi) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className={`glass-card rounded-2xl p-6 transition-all duration-700 ${
                  visible ? "animate-fade-up" : "opacity-0 translate-y-8"
                }`}
                style={{ animationDelay: `${gi * 0.15}s` }}
              >
                {/* Group header */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${group.color} flex items-center justify-center`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-foreground text-lg">{group.title}</h3>
                </div>

                {/* Skill bars */}
                <div className="space-y-4">
                  {group.skills.map((skill, si) => (
                    <div
                      key={skill.name}
                      style={{ transitionDelay: `${si * 80 + gi * 150}ms` }}
                    >
                      <SkillBar
                        name={skill.name}
                        level={skill.level}
                        visible={visible}
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tech badges */}
        <div
          className={`mt-10 glass-card rounded-2xl p-6 transition-all duration-700 delay-500 ${
            visible ? "animate-fade-up" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4 text-center">
            Also familiar with
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "VAPT", "Security Compliance", "Agile", "SDLC", "Requirement Analysis",
              "Git Workflow", "Code Review", "API Design", "JWT", "Debugging",
              "Performance Optimization", "Responsive Design",
            ].map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1.5 rounded-full bg-secondary text-muted-foreground border border-border hover:border-primary/40 hover:text-primary transition-all cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
