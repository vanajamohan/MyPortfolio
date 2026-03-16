import { useEffect, useRef, useState } from "react";
import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Fundamentals of Digital Marketing",
    issuer: "Google Digital Unlocked",
    logo: "G",
    logoColor: "from-blue-500 to-cyan-400",
    description:
      "Comprehensive certification covering SEO, SEM, social media marketing, and web analytics fundamentals from Google.",
    year: "Google Certified",
    category: "Digital Marketing",
  },
  {
    title: "Java / J2EE Certification",
    issuer: "Professional Certification",
    logo: "J",
    logoColor: "from-orange-500 to-red-400",
    description:
      "Certification demonstrating proficiency in Java programming and J2EE enterprise application development.",
    year: "Java Certified",
    category: "Programming",
  },
  {
    title: "Big Data Internship",
    issuer: "UNIQ Technology",
    logo: "U",
    logoColor: "from-violet-500 to-purple-400",
    description:
      "Hands-on internship and certification in Big Data technologies, data processing pipelines, and Hadoop ecosystem.",
    year: "UNIQ Technology",
    category: "Big Data",
  },
  {
    title: "Formal Verification of Cyber Physical Systems",
    issuer: "IISc Bangalore",
    logo: "IISc",
    logoColor: "from-emerald-500 to-teal-400",
    description:
      "Advanced certification from the Indian Institute of Science on formal methods for verifying safety-critical cyber-physical systems.",
    year: "IISc Bangalore",
    category: "Research",
  },
];

export default function Certifications() {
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
    <section id="certifications" className="py-24" ref={ref}>
      <div className="container max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label mx-auto justify-center">Credentials</span>
          <h2 className="heading-lg text-foreground mt-4">
            Certifications &{" "}
            <span className="text-gradient-blue">Achievements</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Continuous learning and professional development across technology domains
          </p>
        </div>

        {/* Cert grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, i) => (
            <div
              key={cert.title}
              className={`glass-card-hover rounded-2xl p-6 cursor-default transition-all duration-700 ${
                visible ? "animate-fade-up" : "opacity-0 translate-y-8"
              }`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="flex items-start gap-4">
                {/* Logo */}
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.logoColor} flex items-center justify-center flex-shrink-0 font-black text-white text-sm`}
                >
                  {cert.logo}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-foreground text-base leading-snug">
                        {cert.title}
                      </h3>
                      <p className="text-primary text-sm font-medium mt-0.5">{cert.issuer}</p>
                    </div>
                    <Award className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                  </div>

                  <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
                    {cert.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-secondary border border-border text-muted-foreground">
                      {cert.category}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <ExternalLink className="w-3 h-3" />
                      {cert.year}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Education note */}
        <div
          className={`mt-10 glass-card rounded-2xl p-6 text-center transition-all duration-700 delay-500 ${
            visible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          <p className="text-sm text-muted-foreground">
            <span className="text-foreground font-semibold">Education: </span>
            Bachelor's degree in Computer Science/Engineering with a focus on software development and systems design.
            Continuous learner committed to staying current with emerging technologies.
          </p>
        </div>
      </div>
    </section>
  );
}
