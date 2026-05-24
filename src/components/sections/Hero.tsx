import {
  ArrowRight,
  BadgeCheck,
  Scale,
  Gavel,
  Shield,
  FileText,
  Users,
  TrendingUp,
} from "lucide-react";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";

const floatingCards = [
  {
    icon: Users,
    label: "Cases Coordinated",
    value: "1,200+",
    className: "top-0 right-0 lg:-right-2",
    delay: "0s",
  },
  {
    icon: Shield,
    label: "Cyber Fraud Cases",
    value: "340+",
    className: "bottom-24 left-0 lg:-left-4",
    delay: "0.5s",
  },
  {
    icon: TrendingUp,
    label: "Success Rate",
    value: "94%",
    className: "bottom-0 right-8 lg:right-4",
    delay: "1s",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900 pt-28 pb-28 sm:pt-32 sm:pb-32 lg:pt-40 lg:pb-36 scroll-mt-24">
      {/* Background gradients */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-navy-600/30 blur-[100px]" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-white/5 blur-[80px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-navy-700/20 blur-[120px]" />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
        aria-hidden
      />

      <Container className="relative">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-12 items-center">
          {/* Left — Content */}
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-navy-100 border border-white/15 shadow-sm backdrop-blur-sm">
              <BadgeCheck className="h-3.5 w-3.5 text-emerald-300" />
              Trusted District Legal Platform
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-white leading-[1.1] tracking-tight">
              Professional Legal Help &{" "}
              <span className="text-navy-200">Case Coordination</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-navy-200/90 leading-relaxed">
              District-level assistance for legal cases, cyber fraud, property
              disputes, and advocate coordination — structured, confidential,
              and accessible.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button
                to="/contact"
                variant="secondary"
                className="shadow-lg shadow-black/10"
              >
                Get Legal Help
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/contact" variant="outline">
                Contact Now
              </Button>
            </div>
          </div>

          {/* Right — Illustration + floating cards */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none lg:min-h-[420px] flex items-center justify-center">
            {/* Main illustration panel */}
            <div className="relative w-full aspect-square max-w-[340px] sm:max-w-[380px] lg:max-w-[400px]">
              {/* Glow behind illustration */}
              <div className="absolute inset-8 rounded-full bg-white/10 blur-2xl" aria-hidden />

              <div className="relative h-full w-full rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-8 shadow-2xl shadow-black/20 backdrop-blur-sm">
                {/* Inner decorative rings */}
                <div className="absolute inset-6 rounded-2xl border border-white/10" aria-hidden />
                <div className="absolute inset-12 rounded-xl border border-dashed border-white/10" aria-hidden />

                {/* Center illustration */}
                <div className="relative flex h-full flex-col items-center justify-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-white/20 to-white/5 shadow-lg shadow-black/15 border border-white/20">
                    <Scale className="h-12 w-12 text-white" strokeWidth={1.25} />
                  </div>

                  <div className="mt-8 flex gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 border border-white/15 shadow-md">
                      <Gavel className="h-5 w-5 text-navy-100" />
                    </div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 border border-white/15 shadow-md">
                      <FileText className="h-5 w-5 text-navy-100" />
                    </div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 border border-white/15 shadow-md">
                      <Shield className="h-5 w-5 text-navy-100" />
                    </div>
                  </div>

                  <p className="mt-6 text-center text-sm font-medium text-navy-200">
                    End-to-end case support
                  </p>
                </div>
              </div>

              {/* Floating stat cards */}
              {floatingCards.map(({ icon: Icon, label, value, className, delay }) => (
                <div
                  key={label}
                  className={`absolute animate-float ${className}`}
                  style={{ animationDelay: delay }}
                >
                  <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/95 px-4 py-3 shadow-xl shadow-black/15 backdrop-blur-md">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-800 text-white shadow-sm">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-lg font-bold leading-none text-navy-900">
                        {value}
                      </p>
                      <p className="mt-0.5 text-xs text-gray-500">{label}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
