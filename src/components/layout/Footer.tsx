import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Scale, Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import { Container } from "../ui/Container";
import { PHONE_DISPLAY, PHONE_TEL } from "../../constants/contact";

const footerLinks = {
  Pages: [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "FAQ", to: "/faq" },
    { label: "Contact Us", to: "/contact" },
  ],
  Services: [
    { label: "Case Management", to: "/services" },
    { label: "Cyber Fraud Help", to: "/services" },
    { label: "Property Disputes", to: "/services" },
    { label: "Documentation", to: "/services" },
    { label: "Advocate Consultation", to: "/services" },
  ],
};

export function Footer() {
  const year = new Date().getFullYear();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="relative bg-navy-900 text-navy-100 overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-navy-500 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-64 w-64 rounded-full bg-navy-700/30 blur-3xl"
        aria-hidden
      />

      <Container className="relative pt-16 pb-8 lg:pt-20 lg:pb-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-white font-bold text-xl tracking-tight transition-opacity hover:opacity-90"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/15">
                <Scale className="h-5 w-5" />
              </span>
              <span className="font-display">Legal Help</span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-navy-200 max-w-sm">
              District-level legal assistance and case coordination for cyber fraud,
              property disputes, documentation, and advocate support.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="lg:col-span-2">
              <h4 className="text-xs font-semibold text-white uppercase tracking-widest">
                {title}
              </h4>
              <ul className="mt-5 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-navy-200 transition-colors duration-200 hover:text-white hover:translate-x-0.5 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-4 sm:col-span-2">
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest">
              Contact
            </h4>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="flex items-center gap-3 text-sm text-navy-200 transition-colors hover:text-white group"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10 transition-colors group-hover:bg-white/10">
                    <Phone className="h-4 w-4" />
                  </span>
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@legalhelp.in"
                  className="flex items-center gap-3 text-sm text-navy-200 transition-colors hover:text-white group"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10 transition-colors group-hover:bg-white/10">
                    <Mail className="h-4 w-4" />
                  </span>
                  raipriyanshu94@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-navy-200">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>Vill:-Kusumahi, PS:-Tarari, Dis:-Ara</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-navy-700/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-navy-400">
            &copy; {year} Legal Help. All rights reserved.
          </p>
          <p className="text-xs sm:text-sm text-navy-400 text-center sm:text-right max-w-md">
            Legal assistance coordination only — not a substitute for licensed legal
            advice.
          </p>
        </div>
      </Container>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-24 right-4 lg:bottom-8 lg:right-8 z-40 flex h-11 w-11 items-center justify-center rounded-xl bg-navy-800 text-white shadow-lg shadow-navy-900/30 transition-all duration-300 hover:bg-navy-700 hover:-translate-y-1 hover:shadow-xl active:scale-95 ${
          showBackToTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </footer>
  );
}
