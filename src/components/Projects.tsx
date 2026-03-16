import { useEffect, useRef, useState } from "react";
import { ExternalLink, Shield, Leaf, BarChart3, Lock } from "lucide-react";

const projects = [
  {
    title: "Navy Project — AIIMS",
    subtitle: "Defense Sector Secure Web Platform",
    badge: "Defense Sector",
    badgeColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    icon: Shield,
    iconBg: "from-blue-500 to-indigo-500",
    org: "C-DAC Chennai",
    description:
      "A secure, high-performance web platform developed for the Indian Navy under C-DAC Chennai. The system emphasizes strict security compliance, optimized UI performance, and seamless API integration.",
    features: [
      "Secure frontend module development with React.js",
      "Performance-optimized UI with lazy loading and code splitting",
      "VAPT compliant — vulnerability assessment and penetration testing",
      "Secure RESTful API integration with authentication layers",
      "Responsive design for multi-device government environments",
      "Strict data access policies and audit trail features",
    ],
    tech: ["React.js", "Node.js", "MongoDB", "VAPT", "JWT", "REST API"],
    highlight: "Defense · Security · Performance",
  },
  {
    title: "TNIAMP Project",
    subtitle: "Tamil Nadu Irrigated Agriculture Modernization",
    badge: "World Bank Funded",
    badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    icon: Leaf,
    iconBg: "from-emerald-500 to-teal-400",
    org: "Anna University",
    description:
      "A large-scale government agriculture modernization web platform funded by the World Bank. Built to manage irrigation data, farmer records, and agricultural analytics across Tamil Nadu.",
    features: [
      "Full stack web application with role-based access control",
      "React.js frontend with dynamic dashboards and data visualization",
      "Node.js + Express.js RESTful backend with MongoDB",
      "Data management modules for agricultural schemes",
      "Analytics and reporting features for government officials",
      "Multi-district data handling with pagination and search",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API", "Chart.js"],
    highlight: "Government · Agriculture · Data Analytics",
  },
  {
    title: "Enterprise Analytics Dashboard",
    subtitle: "Business Intelligence Platform",
    badge: "Enterprise",
    badgeColor: "bg-violet-500/20 text-violet-400 border-violet-500/30",
    icon: BarChart3,
    iconBg: "from-violet-500 to-indigo-400",
    org: "DSRC",
    description:
      "An internal enterprise dashboard for business intelligence and operational tracking. Developed during time at DSRC, featuring real-time data visualization and user management.",
    features: [
      "Interactive charts and graphs for KPI tracking",
      "CRUD operations for records management",
      "User role management and access control",
      "Responsive layouts for desktop and tablet use",
    ],
    tech: ["React.js", "Node.js", "SQL", "JavaScript"],
    highlight: "Enterprise · Analytics · CRUD",
  },
  {
    title: "Security-First Web App",
    subtitle: "Checkpoint ALS Enterprise Solution",
    badge: "Enterprise",
    badgeColor: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    icon: Lock,
    iconBg: "from-orange-500 to-amber-400",
    org: "Checkpoint ALS India",
    description:
      "A full stack web application built for enterprise retail security operations, featuring robust backend logic, secure authentication, and real-time data management.",
    features: [
      "Full stack development from scratch",
      "Secure authentication and session management",
      "Frontend debugging and performance optimization",
      "Cross-browser compatibility and responsive design",
    ],
    tech: ["JavaScript", "Node.js", "MongoDB", "HTML5", "CSS3"],
    highlight: "Retail · Security · Full Stack",
  },
];

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeProject, setActiveProject] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const project = projects[activeProject];

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/10 to-transparent pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label mx-auto justify-center">Portfolio</span>
          <h2 className="heading-lg text-foreground mt-4">
            Featured <span className="text-gradient-blue">Projects</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Key projects delivered across government, defense, and enterprise domains
          </p>
        </div>

        {/* Tab selector */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-10 transition-all duration-700 ${
            visible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          {projects.map((p, i) => (
            <button
              key={p.title}
              onClick={() => setActiveProject(i)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeProject === i
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>

        {/* Project detail card */}
        <div
          key={activeProject}
          className={`transition-all duration-500 ${visible ? "animate-fade-up" : "opacity-0"}`}
        >
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="grid md:grid-cols-2">
              {/* Left panel */}
              <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-border/50">
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${project.iconBg} flex items-center justify-center flex-shrink-0 animate-pulse-glow`}
                  >
                    <project.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className={`inline-flex text-xs px-3 py-1 rounded-full border font-semibold mb-2 ${project.badgeColor}`}>
                      {project.badge}
                    </div>
                    <h3 className="font-black text-foreground text-xl">{project.title}</h3>
                    <p className="text-muted-foreground text-sm">{project.subtitle}</p>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed text-sm mb-6">
                  {project.description}
                </p>

                <div className="mb-6">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">Organization</p>
                  <p className="text-foreground font-semibold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {project.org}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">Domain</p>
                  <p className="text-primary font-medium text-sm">{project.highlight}</p>
                </div>
              </div>

              {/* Right panel */}
              <div className="p-8 md:p-10">
                <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-primary" />
                  Key Features
                </h4>

                <ul className="space-y-3 mb-8">
                  {project.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-primary text-xs font-bold">{i + 1}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>

                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Project cards grid (mini) */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {projects.map((p, i) => (
            <button
              key={p.title}
              onClick={() => setActiveProject(i)}
              className={`glass-card-hover rounded-xl p-4 text-left transition-all duration-200 ${
                activeProject === i ? "border-primary/50" : ""
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg bg-gradient-to-br ${p.iconBg} flex items-center justify-center mb-3`}
              >
                <p.icon className="w-4 h-4 text-white" />
              </div>
              <p className="text-xs font-semibold text-foreground line-clamp-1">{p.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{p.org}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
