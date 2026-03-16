import { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2 } from "lucide-react";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  // EmailJS configuration
  // If you haven't created a `.env` file, these defaults should work with your provided IDs.
  const emailjsServiceId =
    import.meta.env.VITE_EMAILJS_SERVICE_ID ?? "service_f5xd6es";
  const emailjsTemplateId =
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? "template_vhz7pro";
  const emailjsPublicKey =
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? "UEJonVqIsnj3lgVOS";

  const isEmailJsConfigured =
    !!emailjsServiceId && !!emailjsTemplateId && !!emailjsPublicKey;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isEmailJsConfigured) {
      setStatus("error");
      setError(
        "Email sending is not configured. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in .env."
      );
      return;
    }

    setStatus("sending");
    setError(null);

    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: emailjsServiceId,
          template_id: emailjsTemplateId,
          user_id: emailjsPublicKey,
          template_params: {
            name: form.name,
            from_name: form.name,
            from_email: form.email,
            email: form.email,
            subject: form.subject,
            message: form.message,
            time: new Date().toLocaleString(),
          },
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(
          data?.error || JSON.stringify(data) || "Unable to send message. Please try again later."
        );
      }

      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "Vanajamohan771997@gmail.com",
      href: "mailto:Vanajamohan771997@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9514196603",
      href: "tel:+919514196603",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Chennai, Tamil Nadu, India",
      href: "#",
    },
  ];

  return (
    <section id="contact" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 to-transparent pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label mx-auto justify-center">Get In Touch</span>
          <h2 className="heading-lg text-foreground mt-4">
            Let's Work <span className="text-gradient-blue">Together</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Open to full-time opportunities, freelance projects, and technical consultations.
            Let's build something great.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Contact info panel */}
          <div
            className={`md:col-span-2 space-y-4 transition-all duration-700 ${
              visible ? "animate-slide-left" : "opacity-0 -translate-x-10"
            }`}
          >
            {/* Info cards */}
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="glass-card-hover flex items-center gap-4 p-5 rounded-xl group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/25 transition-colors">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">{label}</p>
                  <p className="text-sm font-semibold text-foreground mt-0.5 break-all">{value}</p>
                </div>
              </a>
            ))}

            {/* Availability badge */}
            <div className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-semibold text-foreground">Currently Available</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Open to senior developer roles, MERN stack projects, and enterprise software
                development opportunities in Chennai and remote.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div
            className={`md:col-span-3 transition-all duration-700 delay-200 ${
              visible ? "animate-slide-right" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="glass-card rounded-2xl p-8">
              {status === "sent" ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground mb-6">
                    Thanks for reaching out. I'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="btn-outline-blue px-6 py-2.5 rounded-xl text-sm"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <div>
                  {status === "error" && error ? (
                    <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 mb-5">
                      {error}
                    </div>
                  ) : null}

                  <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      placeholder="Job Opportunity / Project Inquiry"
                      className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary w-full py-3.5 rounded-xl text-sm font-semibold relative z-10 flex items-center justify-center gap-2"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
