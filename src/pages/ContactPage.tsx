import { PageHeader } from "../components/ui/PageHeader";
import { ContactSection } from "../components/sections/ContactSection";

export function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact Us"
        title="Get Legal Help Today"
        description="Fill in your details and we'll connect you on WhatsApp with a pre-filled message — fast, free, and confidential."
        light
      />
      <ContactSection />
    </>
  );
}
