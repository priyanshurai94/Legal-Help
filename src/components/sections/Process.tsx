import { Send, Search, Files, Scale } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "../ui/Container";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimateOnScroll } from "../ui/AnimateOnScroll";

interface Step {
  number: number;
  icon: LucideIcon;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: 1,
    icon: Send,
    title: "Submit Your Issue",
    description:
      "Share your legal matter through our contact form or helpline. Tell us what happened and what support you need.",
  },
  {
    number: 2,
    icon: Search,
    title: "Case Review & Guidance",
    description:
      "Our team reviews your case type, assesses requirements, and outlines the best path forward for your situation.",
  },
  {
    number: 3,
    icon: Files,
    title: "Documentation & Coordination",
    description:
      "We help gather evidence, prepare documents, and coordinate with advocates and relevant authorities.",
  },
  {
    number: 4,
    icon: Scale,
    title: "Legal Support Process",
    description:
      "Ongoing guidance through filings, hearings, and case milestones until your matter reaches resolution.",
  },
];

export function Process() {
  return (
    <Section className="relative bg-navy-900 overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 max-w-3xl bg-gradient-to-r from-transparent via-navy-600 to-transparent" />
        <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-navy-700/40 blur-[100px]" />
        <div className="absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-navy-600/30 blur-[100px]" />
      </div>

      <Container className="relative">
        <AnimateOnScroll>
          <SectionHeading
            label="How It Works"
            title="A Clear Path to Legal Support"
            description="Four simple steps from your first inquiry to coordinated legal assistance — transparent at every stage."
            light
          />
        </AnimateOnScroll>

        <div className="hidden lg:block">
          <div className="relative">
            <div
              className="absolute top-[2.75rem] left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-navy-600 via-navy-400/50 to-navy-600"
              aria-hidden
            />
            <div className="grid grid-cols-4 gap-6 lg:gap-8">
              {steps.map((step, index) => (
                <AnimateOnScroll key={step.number} delay={index * 100}>
                  <StepCard step={step} variant="horizontal" />
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:hidden relative">
          <div
            className="absolute left-[1.375rem] top-8 bottom-8 w-0.5 bg-gradient-to-b from-navy-600 via-navy-400/50 to-navy-600"
            aria-hidden
          />
          <div className="flex flex-col gap-6 sm:gap-8">
            {steps.map((step, index) => (
              <AnimateOnScroll key={step.number} delay={index * 100}>
                <div className="relative flex gap-5 sm:gap-6">
                  <div className="relative z-10 flex shrink-0 flex-col items-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-navy-500 bg-navy-800 text-sm font-bold text-white shadow-lg shadow-black/20">
                      {step.number}
                    </span>
                  </div>
                  <StepCard step={step} variant="vertical" className="flex-1" />
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

interface StepCardProps {
  step: Step;
  variant: "horizontal" | "vertical";
  className?: string;
}

function StepCard({ step, variant, className = "" }: StepCardProps) {
  const isHorizontal = variant === "horizontal";

  return (
    <article
      className={`group h-full rounded-2xl border border-navy-700/60 glass-dark p-6 sm:p-7 transition-all duration-300 hover:border-navy-500 hover:shadow-xl hover:shadow-black/25 hover:-translate-y-1 ${className}`}
    >
      {isHorizontal && (
        <div className="relative z-10 mx-auto mb-6 flex h-11 w-11 items-center justify-center rounded-full border-2 border-navy-500 bg-navy-800 text-sm font-bold text-white shadow-lg shadow-black/20 transition-transform duration-300 group-hover:scale-110">
          {step.number}
        </div>
      )}

      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/10 transition-all duration-300 group-hover:bg-white/15 group-hover:ring-white/20">
        <step.icon className="h-6 w-6" strokeWidth={1.75} />
      </span>

      <h3 className="mt-4 text-lg font-semibold text-white tracking-tight">
        {step.title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-navy-200">
        {step.description}
      </p>

      <span className="mt-4 inline-block text-xs font-semibold uppercase tracking-wider text-navy-400 transition-colors duration-300 group-hover:text-navy-200">
        Step {String(step.number).padStart(2, "0")}
      </span>
    </article>
  );
}
