import { Target, Eye, CheckCircle2 } from "lucide-react";
import { Container } from "../ui/Container";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimateOnScroll } from "../ui/AnimateOnScroll";

const highlights = [
  "District-level legal case coordination",
  "Support for cyber fraud and property disputes",
  "Evidence and documentation assistance",
  "Advocate matching and case follow-up",
];

interface AboutProps {
  showHeading?: boolean;
}

export function About({ showHeading = true }: AboutProps) {
  return (
    <Section className="bg-gray-50">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimateOnScroll>
            <div>
              {showHeading && (
                <SectionHeading
                  label="About Us"
                  title="Making Legal Support Accessible"
                  description="Legal Help is a district-level platform dedicated to helping citizens navigate complex legal processes with clarity and confidence."
                  align="left"
                />
              )}

              <p
                className={`text-gray-600 leading-relaxed mb-8 max-w-lg ${showHeading ? "-mt-10" : ""}`}
              >
                We understand that legal challenges — whether cyber fraud, property
                disputes, or civil cases — can be overwhelming. Our mission is to
                provide structured coordination so you never face the legal system
                alone.
              </p>

              <ul className="space-y-4">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 group">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-navy-700 mt-0.5 transition-transform duration-200 group-hover:scale-110" />
                    <span className="text-gray-700 text-sm sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimateOnScroll>

          <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
            <AnimateOnScroll delay={100}>
              <div className="glass h-full rounded-2xl p-7 sm:p-8 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-white shadow-md">
                  <Target className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-navy-900 tracking-tight">
                  Our Mission
                </h3>
                <p className="mt-3 text-gray-600 leading-relaxed text-sm sm:text-base">
                  To democratize access to legal assistance by providing organized,
                  district-level case coordination for every citizen in need.
                </p>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll delay={200}>
              <div className="glass-dark h-full rounded-2xl p-7 sm:p-8 shadow-lg sm:mt-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/20">
                  <Eye className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white tracking-tight">
                  Our Vision
                </h3>
                <p className="mt-3 text-navy-100 leading-relaxed text-sm sm:text-base">
                  A society where no one is denied legal support due to complexity,
                  cost barriers, or lack of guidance in navigating the system.
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </Container>
    </Section>
  );
}
