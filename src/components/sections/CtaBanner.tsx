import { Link } from "react-router-dom";
import { ArrowRight, Phone, Shield, Clock, MapPin } from "lucide-react";
import { Container } from "../ui/Container";
import { AnimateOnScroll } from "../ui/AnimateOnScroll";
import { PHONE_DISPLAY, PHONE_TEL } from "../../constants/contact";
import { getWhatsAppUrl } from "../../utils/whatsapp";

const trustPoints = [
  { icon: Clock, text: "Response within 24 hours" },
  { icon: Shield, text: "100% confidential" },
  { icon: MapPin, text: "District-level expertise" },
];

export function CtaBanner() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 overflow-hidden">
      <Container>
        <AnimateOnScroll>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16 shadow-2xl shadow-navy-900/30">
            {/* Background effects */}
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-navy-600/40 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage: `linear-gradient(rgba(255,255,255,.9) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,.9) 1px, transparent 1px)`,
                  backgroundSize: "48px 48px",
                }}
              />
            </div>

            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 lg:gap-12">
              <div className="max-w-2xl">
                <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-navy-100 border border-white/15">
                  Start Today
                </span>
                <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-white tracking-tight leading-tight text-balance">
                  Don&apos;t Face Your Legal Matter Alone
                </h2>
                <p className="mt-4 text-base sm:text-lg text-navy-100/90 leading-relaxed max-w-xl">
                  Get professional case coordination for property disputes, cyber
                  fraud, documentation, and more — guided every step of the way.
                </p>

                <ul className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-4 sm:gap-6">
                  {trustPoints.map(({ icon: Icon, text }) => (
                    <li
                      key={text}
                      className="flex items-center gap-2.5 text-sm text-navy-100"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15">
                        <Icon className="h-4 w-4 text-white" />
                      </span>
                      {text}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 w-full lg:w-auto lg:min-w-[280px] shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-base font-semibold text-navy-900 shadow-lg shadow-black/20 transition-all duration-200 hover:bg-navy-50 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98]"
                >
                  Get Legal Help Now
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-7 py-4 text-base font-semibold text-white shadow-lg shadow-[#25D366]/25 transition-all duration-200 hover:bg-[#20bd5a] hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/25 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:border-white/40 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <Phone className="h-5 w-5" />
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </Container>
    </section>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
