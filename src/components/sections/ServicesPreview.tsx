import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Container } from "../ui/Container";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { ServiceCard } from "../ui/ServiceCard";
import { AnimateOnScroll } from "../ui/AnimateOnScroll";
import { services } from "../../data/services";

export function ServicesPreview() {
  const preview = services.slice(0, 3);

  return (
    <Section className="relative bg-gray-50 overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 max-w-3xl bg-gradient-to-r from-transparent via-navy-200 to-transparent"
        aria-hidden
      />
      <Container className="relative">
        <AnimateOnScroll>
          <SectionHeading
            label="Our Services"
            title="How We Can Help You"
            description="Professional legal coordination across case types — explore our core services or view the full list."
          />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {preview.map((service, index) => (
            <AnimateOnScroll key={service.title} delay={index * 80}>
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll delay={200}>
          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-800 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-navy-900/15 transition-all duration-200 hover:bg-navy-700 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98]"
            >
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </AnimateOnScroll>
      </Container>
    </Section>
  );
}
