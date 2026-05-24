import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { ServicesGrid } from "../components/sections/ServicesGrid";
import { Section } from "../components/ui/Section";
import { Container } from "../components/ui/Container";
import { AnimateOnScroll } from "../components/ui/AnimateOnScroll";

const highlights = [
  "District court and police procedure expertise",
  "End-to-end case tracking and coordination",
  "Evidence and documentation assistance",
  "Advocate matching and consultation support",
];

export function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Services"
        title="Professional Legal Services"
        description="Comprehensive district-level legal coordination — from case management and documentation to cyber fraud support and advocate consultation."
        light
      />

      <Section className="!pt-0 bg-white">
        <Container>
          <AnimateOnScroll>
            <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-16">
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                Whether you face a property dispute, cyber fraud, or need court
                filing support, our team provides structured guidance at every step.
                We coordinate — not replace — your legal representation.
              </p>
              <ul className="mt-8 grid sm:grid-cols-2 gap-3 text-left max-w-2xl mx-auto">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-navy-700" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimateOnScroll>
        </Container>
      </Section>

      <ServicesGrid showHeading={false} className="pb-8 bg-white" />

      <Section className="!pt-0 bg-gray-50">
        <Container>
          <AnimateOnScroll>
            <div className="glass rounded-2xl p-8 sm:p-10 text-center max-w-2xl mx-auto">
              <h2 className="font-display text-2xl font-bold text-navy-900">
                Not sure which service you need?
              </h2>
              <p className="mt-3 text-gray-600 leading-relaxed">
                Describe your situation and our team will guide you to the right
                support path.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-navy-800 px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-navy-700 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98]"
              >
                Get Free Guidance
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </AnimateOnScroll>
        </Container>
      </Section>
    </>
  );
}
