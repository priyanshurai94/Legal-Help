import {
  Award,
  Lock,
  Zap,
  MapPinned,
  Users,
  ShieldCheck,
  Clock,
  Building2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "../ui/Container";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimateOnScroll } from "../ui/AnimateOnScroll";

interface Stat {
  icon: LucideIcon;
  value: string;
  label: string;
}

interface Reason {
  icon: LucideIcon;
  title: string;
  description: string;
}

const stats: Stat[] = [
  { icon: Users, value: "1,200+", label: "Cases Coordinated" },
  { icon: ShieldCheck, value: "100%", label: "Confidential Handling" },
  { icon: Clock, value: "<24 hrs", label: "Average Response Time" },
  { icon: Building2, value: "50+", label: "Districts Covered" },
];

const reasons: Reason[] = [
  {
    icon: Award,
    title: "Experienced Legal Coordination",
    description:
      "Seasoned coordinators who understand court procedures, filings, and how to keep your case moving forward efficiently.",
  },
  {
    icon: Lock,
    title: "Confidential Case Handling",
    description:
      "Your personal details and case information are protected with strict privacy standards at every stage.",
  },
  {
    icon: Zap,
    title: "Fast Response Support",
    description:
      "Prompt callbacks and clear next steps so you are never left waiting without guidance on your legal matter.",
  },
  {
    icon: MapPinned,
    title: "District Level Assistance",
    description:
      "Local expertise in district courts, police stations, and regional processes tailored to your jurisdiction.",
  },
];

export function WhyChooseUs() {
  return (
    <Section id="why-us" className="relative bg-white overflow-hidden">
      <div
        className="pointer-events-none absolute -right-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-navy-50 blur-3xl"
        aria-hidden
      />

      <Container className="relative">
        <AnimateOnScroll>
          <SectionHeading
            label="Why Choose Us"
            title="Trusted Partner for Your Legal Journey"
            description="Professional coordination built on experience, confidentiality, speed, and deep district-level knowledge."
          />
        </AnimateOnScroll>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 mb-14 lg:mb-20">
          {stats.map((stat, index) => (
            <AnimateOnScroll key={stat.label} delay={index * 80}>
              <div className="group glass h-full rounded-2xl p-5 sm:p-6 shadow-sm transition-all duration-300 hover:border-navy-200 hover:shadow-lg hover:shadow-navy-900/5 hover:-translate-y-1">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-800 text-white transition-transform duration-300 group-hover:scale-110">
                  <stat.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-gray-600">{stat.label}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
          {reasons.map((reason, index) => (
            <AnimateOnScroll key={reason.title} delay={index * 100}>
              <article className="group flex h-full gap-5 rounded-2xl border border-gray-200/80 bg-white p-6 sm:p-7 shadow-sm transition-all duration-300 hover:border-navy-200 hover:shadow-lg hover:-translate-y-1">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-800 ring-1 ring-navy-100 transition-all duration-300 group-hover:bg-navy-800 group-hover:text-white group-hover:ring-navy-800 group-hover:shadow-md">
                  <reason.icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-navy-900">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </Section>
  );
}
