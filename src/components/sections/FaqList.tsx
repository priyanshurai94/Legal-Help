import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimateOnScroll } from "../ui/AnimateOnScroll";
import { FaqItem } from "../ui/FaqItem";
import { faqs } from "../../data/faqs";

interface FaqListProps {
  showHeading?: boolean;
  showCta?: boolean;
}

export function FaqList({ showHeading = true, showCta = true }: FaqListProps) {
  return (
    <Container>
      {showHeading && (
        <AnimateOnScroll>
          <SectionHeading
            label="FAQ"
            title="Common Legal Help Questions"
            description="Quick answers about our services, process, and how we support you through legal matters."
          />
        </AnimateOnScroll>
      )}

      <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4">
        {faqs.map((faq, index) => (
          <AnimateOnScroll key={faq.question} delay={index * 60}>
            <FaqItem
              question={faq.question}
              answer={faq.answer}
              defaultOpen={index === 0}
            />
          </AnimateOnScroll>
        ))}
      </div>

      {showCta && (
        <AnimateOnScroll delay={200}>
          <div className="mt-12 sm:mt-14 max-w-3xl mx-auto glass rounded-2xl p-6 sm:p-8 text-center">
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Still have questions? Our team is ready to help with your specific
              legal matter.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-navy-800 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-navy-900/15 transition-all duration-200 hover:bg-navy-700 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" />
              Contact Us
            </Link>
          </div>
        </AnimateOnScroll>
      )}
    </Container>
  );
}
