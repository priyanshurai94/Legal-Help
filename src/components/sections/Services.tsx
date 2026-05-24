import { Section } from "../ui/Section";
import { ServicesGrid } from "./ServicesGrid";

export function Services() {
  return (
    <Section className="relative bg-gray-50 overflow-hidden">
      <ServicesGrid />
    </Section>
  );
}
