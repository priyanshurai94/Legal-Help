import { PageHeader } from "../components/ui/PageHeader";
import { Section } from "../components/ui/Section";
import { FaqList } from "../components/sections/FaqList";

export function FaqPage() {
  return (
    <>
      <PageHeader
        label="FAQ"
        title="Frequently Asked Questions"
        description="Find answers about our legal coordination services, confidentiality, timelines, and how to get started."
        light
      />
      <Section className="!pt-0 bg-white">
        <FaqList showHeading={false} />
      </Section>
    </>
  );
}
