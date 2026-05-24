import { Container } from "../ui/Container";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimateOnScroll } from "../ui/AnimateOnScroll";
import { TestimonialCard } from "../ui/TestimonialCard";

const testimonials = [
  {
    quote:
      "I was lost after an online fraud incident. Legal Help guided me through the complaint process, helped organize my evidence, and connected me with an advocate. Their coordination made a stressful situation manageable.",
    name: "Priya Sharma",
    role: "Cyber Fraud Case",
    caseType: "Cyber Fraud",
  },
  {
    quote:
      "Our family property dispute had been dragging for years. The team helped us understand documentation requirements and coordinated every court filing step. Clear communication and genuine support throughout.",
    name: "Rajesh Kumar",
    role: "Property Dispute",
    caseType: "Property Dispute",
  },
  {
    quote:
      "From the first WhatsApp message to advocate consultation, everything was structured and professional. They responded quickly and kept me informed at every stage. Highly recommend for district-level legal help.",
    name: "Anita Desai",
    role: "Legal Consultation",
    caseType: "Family & Civil Matter",
  },
];

export function Testimonials() {
  return (
    <Section className="relative bg-gray-50 overflow-hidden">
      <div
        className="pointer-events-none absolute top-1/2 left-0 h-80 w-80 -translate-y-1/2 rounded-full bg-navy-100/60 blur-3xl"
        aria-hidden
      />

      <Container className="relative">
        <AnimateOnScroll>
          <SectionHeading
            label="Testimonials"
            title="What Our Clients Say"
            description="Real experiences from individuals who received legal coordination and support through our platform."
          />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {testimonials.map((item, index) => (
            <AnimateOnScroll key={item.name} delay={index * 100}>
              <TestimonialCard
                quote={item.quote}
                name={item.name}
                role={item.role}
                caseType={item.caseType}
              />
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </Section>
  );
}
