import { Github, Linkedin, Mail, Phone, Code2, Heart, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-border/50">
      {/* Top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Code2 className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground text-lg">
                Vanaja Mohan<span className="text-primary">.</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Full Stack Developer specializing in MERN stack solutions for government and enterprise applications.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-widest">
              Navigate
            </h4>
            <ul className="space-y-2">
              {["About", "Skills", "Experience", "Projects", "Certifications", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <button
                      onClick={() =>
                        document
                          .getElementById(link.toLowerCase())
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-widest">
              Connect
            </h4>
            <div className="space-y-3 mb-6">
              <a
                href="mailto:Vanajamohan771997@gmail.com"
                className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors group"
              >
                <Mail className="w-4 h-4 text-primary" />
                <span className="break-all">Vanajamohan771997@gmail.com</span>
              </a>
              <a
                href="tel:+919514196603"
                className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4 text-primary" />
                +91 9514196603
              </a>
            </div>

            <div className="flex gap-3">
              {[
                { icon: Github, href: "https://github.com/vanajamohan", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/vanaja-mohan-818688124", label: "LinkedIn" },
                { icon: Mail, href: "mailto:Vanajamohan771997@gmail.com", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-border hover:border-primary/60 flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-200 hover:bg-primary/10"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors group"
          >
            Back to top
            <div className="w-6 h-6 rounded border border-border group-hover:border-primary/60 flex items-center justify-center group-hover:bg-primary/10 transition-all">
              <ArrowUp className="w-3 h-3" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
