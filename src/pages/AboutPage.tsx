import { PageHeader } from "../components/ui/PageHeader";
import { About } from "../components/sections/About";
import { WhyChooseUs } from "../components/sections/WhyChooseUs";
import { Process } from "../components/sections/Process";

export function AboutPage() {
  return (
    <>
      <PageHeader
        label="About Us"
        title="Your Trusted Legal Coordination Partner"
        description="We help citizens navigate complex legal processes with structured, district-level support — from cyber fraud to property disputes and beyond."
        light
      />
      <About showHeading={false} />
      <WhyChooseUs />
      <Process />
    </>
  );
}
