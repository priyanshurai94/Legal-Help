import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { ServiceCard } from "../ui/ServiceCard";
import { AnimateOnScroll } from "../ui/AnimateOnScroll";
import { services } from "../../data/services";

interface ServicesGridProps {
  showHeading?: boolean;
  className?: string;
}

export function ServicesGrid({
  showHeading = true,
  className = "",
}: ServicesGridProps) {
  return (
    <div className={className}>
      <Container>
        {showHeading && (
          <AnimateOnScroll>
            <SectionHeading
              label="Our Services"
              title="Professional Legal Services"
              description="End-to-end district-level support across case types — delivered with clarity, care, and professional coordination."
            />
          </AnimateOnScroll>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <AnimateOnScroll key={service.title} delay={index * 80}>
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </div>
  );
}
