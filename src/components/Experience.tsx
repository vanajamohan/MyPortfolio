import { useEffect, useRef, useState } from "react";
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp } from "lucide-react";

const experiences = [
  {
    title: "Project Engineer",
    company: "C-DAC (Centre for Development of Advanced Computing)",
    location: "Chennai, India",
    period: "Aug 2024 – Present",
    type: "Current",
    color: "from-blue-500 to-cyan-400",
    responsibilities: [
      "Developing secure and scalable web applications for defense sector clients",
      "Leading frontend module development using React.js with performance-first approach",
      "Managing Git repositories — branching strategies, code reviews, and releases",
      "Ensuring VAPT (Vulnerability Assessment and Penetration Testing) compliance",
      "Conducting client coordination and requirement analysis for new features",
      "Working with Node.js backend APIs and RESTful architecture",
    ],
    tech: ["React.js", "Node.js", "MongoDB", "Git", "VAPT"],
  },
  {
    title: "Project Associate",
    company: "Anna University",
    location: "Chennai, India",
    period: "Sep 2021 – Jul 2024",
    type: "3 years",
    color: "from-indigo-500 to-blue-500",
    responsibilities: [
      "Worked on government-funded software systems including TNIAMP (World Bank funded)",
      "Full stack development using React.js, Node.js, Express.js, and MongoDB",
      "Developed data management and analytics modules for agricultural platforms",
      "Collaborated in an Agile environment — sprint planning and delivery cycles",
      "Participated in requirement workshops and delivered production-ready features",
      "Mentored junior team members on MERN stack best practices",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Agile"],
  },
  {
    title: "Associate Software Engineer",
    company: "DSRC",
    location: "India",
    period: "Feb 2021 – Jul 2021",
    type: "6 months",
    color: "from-violet-500 to-indigo-500",
    responsibilities: [
      "Developed enterprise web applications for internal business use",
      "Worked on both frontend and backend modules of complex systems",
      "Collaborated with senior engineers on architecture decisions",
      "Participated in code reviews and followed clean code principles",
    ],
    tech: ["JavaScript", "React", "Node.js", "SQL"],
  },
  {
    title: "Associate Software Engineer",
    company: "Checkpoint ALS India Pvt Ltd",
    location: "India",
    period: "Aug 2018 – Apr 2020",
    type: "1.5 years",
    color: "from-sky-500 to-blue-400",
    responsibilities: [
      "Developed and maintained full stack web applications for enterprise clients",
      "Worked on frontend and backend modules from scratch",
      "Debugging, testing, and performance optimization of existing systems",
      "Collaborated with cross-functional teams to deliver project milestones",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Node.js", "MongoDB"],
  },
];

function ExperienceCard({
  exp,
  index,
  visible,
}: {
  exp: (typeof experiences)[0];
  index: number;
  visible: boolean;
}) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <div
      className={`transition-all duration-700 ${
        visible ? "animate-fade-up opacity-100" : "opacity-0 translate-y-8"
      }`}
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <div className="relative flex gap-6">
        {/* Timeline line */}
        <div className="flex flex-col items-center">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          {index < experiences.length - 1 && (
            <div className="w-px flex-1 bg-gradient-to-b from-border to-transparent mt-2 min-h-[20px]" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 pb-8">
          <div className="glass-card rounded-2xl overflow-hidden">
            {/* Header */}
            <button
              className="w-full text-left p-6 hover:bg-secondary/30 transition-colors"
              onClick={() => setExpanded(!expanded)}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-foreground text-lg">{exp.title}</h3>
                    {index === 0 && (
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary/20 text-primary font-semibold border border-primary/30">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-primary font-medium">{exp.company}</p>
                  <div className="flex flex-wrap items-center gap-4 mt-2">
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </span>
                  </div>
                </div>
                <div className="text-muted-foreground flex-shrink-0 mt-1">
                  {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </div>
            </button>

            {/* Expanded content */}
            {expanded && (
              <div className="px-6 pb-6 border-t border-border/50">
                <ul className="mt-4 space-y-2">
                  {exp.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full bg-secondary border border-border text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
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
    <section id="experience" className="py-24" ref={ref}>
      <div className="container max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label mx-auto justify-center">Work History</span>
          <h2 className="heading-lg text-foreground mt-4">
            Professional <span className="text-gradient-blue">Experience</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            A track record of delivering impactful software in government, defense, and enterprise sectors
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.company} exp={exp} index={i} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
