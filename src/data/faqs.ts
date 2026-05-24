export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "What services does Legal Help provide?",
    answer:
      "We offer district-level legal coordination including case management, evidence and documentation support, property and family dispute guidance, cyber fraud and criminal case assistance, court filing help, and advocate consultation — all structured to guide you through the legal process.",
  },
  {
    question: "Is Legal Help a substitute for hiring a lawyer?",
    answer:
      "No. We provide legal assistance coordination and guidance, not licensed legal representation. We help you understand procedures, prepare documents, and connect with qualified advocates when representation is needed. For specific legal advice, consult a licensed advocate.",
  },
  {
    question: "How do I get started?",
    answer:
      "Fill out our contact form or reach us on WhatsApp. Share your name, phone number, issue type, and a brief description. Our team reviews your matter and responds with next steps, usually within 24 hours.",
  },
  {
    question: "Can you help with cyber fraud and online scams?",
    answer:
      "Yes. We assist victims of cyber fraud with complaint filing guidance, evidence preservation, documentation for police and cyber cells, and coordination with authorities. Early action improves the chances of a proper response.",
  },
  {
    question: "Is my case information kept confidential?",
    answer:
      "Absolutely. All personal details and case information are handled with strict confidentiality. We only share information with advocates or authorities when necessary and with your knowledge, as part of your case coordination.",
  },
  {
    question: "What documents should I keep ready?",
    answer:
      "It depends on your case type. Generally, keep ID proof, any FIR or police complaints, contracts, property papers, bank statements (for fraud cases), screenshots, emails, and correspondence. Our team will advise you on specific documents after reviewing your matter.",
  },
  {
    question: "How long does the legal support process take?",
    answer:
      "Timelines vary by case type and court schedules. Simple documentation support may take days; property or criminal matters can take weeks or months. We provide realistic timelines after your initial case review and keep you updated at each stage.",
  },
  {
    question: "Do you only serve specific districts?",
    answer:
      "We specialize in district-level legal processes and local court procedures. Contact us with your location details — we will confirm whether we can assist in your district or guide you to the appropriate resources.",
  },
];
