import {
  ArrowRight,
  Award,
  DollarSign,
  Globe,
  Headphones,
  Mail,
  Menu,
  MessageCircle,
  Palette,
  Phone,
  Sparkles,
  Video,
  X,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.12 },
    );

    const elements = document.querySelectorAll(".reveal");
    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why-us" },
    { label: "Contact", href: "#contact" },
  ];

  const handleNavClick = useCallback(() => setMenuOpen(false), []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "navbar-solid border-navy-border"
          : "navbar-transparent border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo */}
          <a
            href="#home"
            className="font-display font-bold text-xl sm:text-2xl text-gold tracking-tight"
          >
            Majid Company
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-gold transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="cta-btn text-sm font-semibold px-4 py-2 rounded-lg"
            >
              Get Started
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden p-2 text-foreground/80 hover:text-gold transition-colors"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden navbar-solid border-t border-navy-border">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-2.5 px-3 text-sm font-medium text-foreground/80 hover:text-gold hover:bg-navy-elevated rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                handleNavClick();
                window.location.hash = "#contact";
              }}
              className="mt-2 cta-btn text-sm font-semibold px-4 py-2.5 rounded-lg text-center w-full"
            >
              Get Started
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1600x700.jpg')",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "rgba(10, 14, 60, 0.78)" }}
      />

      {/* Decorative gold glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 60%, oklch(0.82 0.18 85 / 0.06) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 text-gold text-sm font-medium mb-6 animate-fade-up">
          <Sparkles size={14} />
          Hi, my name is Majid 👋
        </div>

        {/* Company Name */}
        <h1
          className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-white mb-5"
          style={{
            animationDelay: "0.1s",
            animation: "fade-up 0.7s ease 0.1s both",
          }}
        >
          Majid Company
        </h1>

        {/* Tagline */}
        <p
          className="text-gold font-semibold text-lg sm:text-xl lg:text-2xl mb-4 leading-snug"
          style={{ animation: "fade-up 0.7s ease 0.25s both" }}
        >
          Professional Digital Services to Help Your Business Grow Online
        </p>

        {/* Subtext */}
        <p
          className="text-foreground/60 text-base sm:text-lg mb-10 tracking-wide"
          style={{ animation: "fade-up 0.7s ease 0.4s both" }}
        >
          Fast Delivery &nbsp;|&nbsp; Best Quality &nbsp;|&nbsp; 100% Client
          Satisfaction
        </p>

        {/* CTA */}
        <div style={{ animation: "fade-up 0.7s ease 0.55s both" }}>
          <a
            href="#contact"
            className="cta-btn inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold"
          >
            Get Started
            <ArrowRight size={18} />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/40 text-xs">
        <span>Scroll down</span>
        <div className="w-px h-8 bg-gradient-to-b from-foreground/40 to-transparent" />
      </div>
    </section>
  );
}

// ─── About Section ────────────────────────────────────────────────────────────
function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title font-display text-3xl sm:text-4xl font-bold text-center text-foreground mb-14">
          About Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Visual side */}
          <div className="reveal flex justify-center">
            <div
              className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl flex items-center justify-center"
              style={{
                border: "2px solid oklch(0.82 0.18 85 / 0.6)",
                background:
                  "linear-gradient(135deg, oklch(0.15 0.05 265) 0%, oklch(0.19 0.07 265) 100%)",
                boxShadow:
                  "0 0 60px oklch(0.82 0.18 85 / 0.12), inset 0 0 30px oklch(0.82 0.18 85 / 0.04)",
              }}
            >
              {/* Decorative pattern */}
              <div className="absolute inset-4 rounded-2xl border border-gold/20" />
              <div className="text-center">
                <div className="text-7xl mb-3">💼</div>
                <div className="text-gold font-display font-bold text-lg">
                  Digital Services
                </div>
                <div className="text-foreground/50 text-sm mt-1">
                  Since 2024
                </div>
              </div>
              {/* Corner accents */}
              <div
                className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 rounded-tl-lg"
                style={{ borderColor: "oklch(0.82 0.18 85)" }}
              />
              <div
                className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 rounded-tr-lg"
                style={{ borderColor: "oklch(0.82 0.18 85)" }}
              />
              <div
                className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 rounded-bl-lg"
                style={{ borderColor: "oklch(0.82 0.18 85)" }}
              />
              <div
                className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 rounded-br-lg"
                style={{ borderColor: "oklch(0.82 0.18 85)" }}
              />
            </div>
          </div>

          {/* Text side */}
          <div className="reveal reveal-delay-2">
            <div className="inline-flex items-center gap-2 text-gold text-sm font-semibold uppercase tracking-wider mb-4">
              <div className="w-8 h-px bg-gold/60" />
              Who We Are
            </div>
            <p className="text-foreground/80 text-base lg:text-lg leading-relaxed mb-6">
              Majid Company is a digital service provider. We help clients with
              creative and online work like video editing, graphic design, and
              other digital solutions.
            </p>
            <p className="text-foreground/70 text-base leading-relaxed mb-8">
              Our mission is to give high-quality work at affordable prices —
              making professional digital services accessible to businesses and
              creators of all sizes.
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6">
              {[
                { value: "100+", label: "Projects Done" },
                { value: "50+", label: "Happy Clients" },
                { value: "100%", label: "Satisfaction" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-display font-bold text-2xl text-gold">
                    {stat.value}
                  </div>
                  <div className="text-foreground/50 text-xs mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Services Section ─────────────────────────────────────────────────────────
interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delayClass: string;
}

function ServiceCard({
  icon,
  title,
  description,
  delayClass,
}: ServiceCardProps) {
  return (
    <div
      className={`reveal ${delayClass} service-card bg-navy-card rounded-2xl p-7 flex flex-col gap-4`}
      style={{ border: "1px solid oklch(0.28 0.07 265)" }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-gold"
        style={{ background: "oklch(0.82 0.18 85 / 0.12)" }}
      >
        {icon}
      </div>
      <h3 className="font-display font-bold text-xl text-foreground">
        {title}
      </h3>
      <p className="text-foreground/60 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: <Video size={22} />,
      title: "Video Editing",
      description:
        "Professional video editing for YouTube, Instagram reels, and social media. Engaging cuts, transitions, and color grading.",
      delayClass: "reveal-delay-1",
    },
    {
      icon: <Palette size={22} />,
      title: "Graphic Design",
      description:
        "Posters, banners, thumbnails, logos, and social media posts. Eye-catching visuals that make your brand stand out.",
      delayClass: "reveal-delay-2",
    },
    {
      icon: <Globe size={22} />,
      title: "Digital Services",
      description:
        "Online work, content creation, and business support services. End-to-end digital solutions tailored for your needs.",
      delayClass: "reveal-delay-3",
    },
  ];

  return (
    <section
      id="services"
      className="py-20 lg:py-28 px-4"
      style={{ background: "oklch(0.13 0.045 265)" }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 text-gold text-sm font-semibold uppercase tracking-wider mb-3">
            <div className="w-6 h-px bg-gold/60" />
            What We Offer
            <div className="w-6 h-px bg-gold/60" />
          </div>
          <h2 className="section-title font-display text-3xl sm:text-4xl font-bold text-foreground">
            Our Services
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Why Choose Us ────────────────────────────────────────────────────────────
interface FeatureTileProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delayClass: string;
}

function FeatureTile({
  icon,
  title,
  description,
  delayClass,
}: FeatureTileProps) {
  return (
    <div
      className={`reveal ${delayClass} feature-tile bg-navy-card rounded-2xl p-6 flex flex-col items-center text-center gap-3`}
      style={{ border: "1px solid oklch(0.28 0.07 265)" }}
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center"
        style={{
          background: "oklch(0.82 0.18 85 / 0.12)",
          border: "1px solid oklch(0.82 0.18 85 / 0.3)",
        }}
      >
        {icon}
      </div>
      <h3 className="font-display font-bold text-lg text-foreground">
        {title}
      </h3>
      <p className="text-foreground/55 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function WhyUsSection() {
  const features = [
    {
      icon: <Zap size={24} className="text-gold" />,
      title: "Fast Delivery",
      description:
        "We deliver on time, every time. Speed without compromising quality.",
      delayClass: "reveal-delay-1",
    },
    {
      icon: <Award size={24} className="text-gold" />,
      title: "Professional Quality",
      description:
        "High standards in every project. We take pride in our craftsmanship.",
      delayClass: "reveal-delay-2",
    },
    {
      icon: <DollarSign size={24} className="text-gold" />,
      title: "Affordable Price",
      description:
        "Premium work at budget-friendly rates. Get more value for your money.",
      delayClass: "reveal-delay-3",
    },
    {
      icon: <Headphones size={24} className="text-gold" />,
      title: "Friendly Support",
      description:
        "Always here to help you. Our team is available to answer your questions.",
      delayClass: "reveal-delay-4",
    },
  ];

  return (
    <section id="why-us" className="py-20 lg:py-28 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 text-gold text-sm font-semibold uppercase tracking-wider mb-3">
            <div className="w-6 h-px bg-gold/60" />
            Our Strengths
            <div className="w-6 h-px bg-gold/60" />
          </div>
          <h2 className="section-title font-display text-3xl sm:text-4xl font-bold text-foreground">
            Why Choose Us
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature) => (
            <FeatureTile key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────
function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 lg:py-28 px-4"
      style={{ background: "oklch(0.13 0.045 265)" }}
    >
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-12 reveal">
          <div className="inline-flex items-center gap-2 text-gold text-sm font-semibold uppercase tracking-wider mb-3">
            <div className="w-6 h-px bg-gold/60" />
            Reach Out
            <div className="w-6 h-px bg-gold/60" />
          </div>
          <h2 className="section-title font-display text-3xl sm:text-4xl font-bold text-foreground">
            Contact Us
          </h2>
          <p className="text-foreground/60 mt-4 text-base">
            Ready to take your business to the next level? Let's talk.
          </p>
        </div>

        {/* Contact Card */}
        <div
          className="reveal reveal-delay-2 rounded-2xl p-8 sm:p-10"
          style={{
            background: "oklch(0.15 0.05 265)",
            border: "1px solid oklch(0.28 0.07 265)",
            boxShadow: "0 20px 50px oklch(0 0 0 / 0.3)",
          }}
        >
          {/* Contact rows */}
          <div className="flex flex-col gap-5 mb-8">
            {/* Phone */}
            <div
              className="flex items-center gap-4 p-4 rounded-xl"
              style={{ background: "oklch(0.19 0.07 265)" }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "oklch(0.82 0.18 85 / 0.15)" }}
              >
                <Phone size={18} className="text-gold" />
              </div>
              <div>
                <div className="text-foreground/50 text-xs uppercase tracking-wider mb-0.5">
                  Phone
                </div>
                <a
                  href="tel:7868016295"
                  className="text-foreground font-semibold text-base hover:text-gold transition-colors"
                >
                  7868016295
                </a>
              </div>
            </div>

            {/* Email */}
            <div
              className="flex items-center gap-4 p-4 rounded-xl"
              style={{ background: "oklch(0.19 0.07 265)" }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "oklch(0.82 0.18 85 / 0.15)" }}
              >
                <Mail size={18} className="text-gold" />
              </div>
              <div>
                <div className="text-foreground/50 text-xs uppercase tracking-wider mb-0.5">
                  Email
                </div>
                <a
                  href="mailto:yourgmail@gmail.com"
                  className="text-foreground font-semibold text-base hover:text-gold transition-colors"
                >
                  yourgmail@gmail.com
                </a>
              </div>
            </div>

            {/* WhatsApp note */}
            <div
              className="flex items-center gap-4 p-4 rounded-xl"
              style={{ background: "oklch(0.19 0.07 265)" }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(37, 211, 102, 0.15)" }}
              >
                <MessageCircle size={18} style={{ color: "#25d366" }} />
              </div>
              <div>
                <div className="text-foreground/50 text-xs uppercase tracking-wider mb-0.5">
                  WhatsApp
                </div>
                <span className="text-foreground font-semibold text-base">
                  Available anytime
                </span>
              </div>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/7868016295"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn w-full flex items-center justify-center gap-3 py-4 rounded-xl text-white font-bold text-base shadow-lg"
          >
            <MessageCircle size={20} />💬 Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="py-10 px-4 border-t"
      style={{
        background: "oklch(0.09 0.035 265)",
        borderColor: "oklch(0.22 0.06 265)",
      }}
    >
      <div className="max-w-5xl mx-auto text-center">
        <div className="font-display font-bold text-xl text-gold mb-1">
          Majid Company
        </div>
        <div className="text-foreground/50 text-sm mb-6">
          Professional Digital Services
        </div>

        {/* Nav links */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-8">
          {["Home", "About", "Services", "Why Us", "Contact"].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase().replace(" ", "-")}`}
              className="text-foreground/50 hover:text-gold text-sm transition-colors"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="w-24 h-px bg-gold/20 mx-auto mb-6" />

        <p className="text-foreground/40 text-sm">
          © {year} Majid Company. All rights reserved.
        </p>
        <p className="text-foreground/30 text-xs mt-2">
          Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold/60 transition-colors underline underline-offset-2"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  useScrollReveal();

  // Set meta tags
  const titleRef = useRef(false);
  useEffect(() => {
    if (titleRef.current) return;
    titleRef.current = true;
    document.title = "Majid Company — Professional Digital Services";
    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? "property" : "name";
      let el = document.querySelector(
        `meta[${attr}="${name}"]`,
      ) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.content = content;
    };
    setMeta(
      "description",
      "Majid Company offers professional digital services including video editing, graphic design, and digital solutions at affordable prices.",
    );
    setMeta("og:title", "Majid Company — Professional Digital Services", true);
    setMeta(
      "og:description",
      "Video editing, graphic design & digital solutions. Fast delivery, affordable prices, 100% client satisfaction.",
      true,
    );
    setMeta("og:type", "website", true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", "Majid Company — Professional Digital Services");
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhyUsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
