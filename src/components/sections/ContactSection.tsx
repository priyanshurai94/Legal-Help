import { useState, type FormEvent } from "react";
import {
  MapPin,
  Phone,
  Clock,
  Send,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { Container } from "../ui/Container";
import { AnimateOnScroll } from "../ui/AnimateOnScroll";
import { Toast } from "../ui/Toast";
import { PHONE_DISPLAY, PHONE_TEL } from "../../constants/contact";
import { validateIndianPhone } from "../../utils/phoneValidation";
import {
  buildWhatsAppMessage,
  getWhatsAppUrl,
  redirectToWhatsApp,
} from "../../utils/whatsapp";

const ISSUE_TYPES = [
  "Property Dispute",
  "Family Dispute",
  "Cyber Fraud",
  "Criminal Matter",
  "Documentation Support",
  "Legal Consultation",
  "Other Legal Issue",
] as const;

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    detail: "Vill:-Kusumahi, PS:-Tarari, Dis:-Ara — visit by appointment",
  },
  {
    icon: Phone,
    title: "Direct Line",
    detail: `${PHONE_DISPLAY} (Mon–Sat, 9 AM–6 PM)`,
  },
  {
    icon: Clock,
    title: "Response Time",
    detail: "We typically respond within 24 hours on WhatsApp",
  },
];

const inputClass =
  "w-full rounded-xl border border-gray-200/80 bg-white/80 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 backdrop-blur-sm transition-all duration-200 focus:border-navy-500 focus:bg-white focus:ring-2 focus:ring-navy-500/15 focus:outline-none hover:border-gray-300";

const labelClass = "block text-sm font-medium text-navy-900 mb-1.5";

export function ContactSection() {
  const [phoneError, setPhoneError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPhoneError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = (formData.get("name") as string).trim();
    const phone = (formData.get("phone") as string).trim();
    const issueType = formData.get("issueType") as string;
    const message = (formData.get("message") as string).trim();

    const phoneResult = validateIndianPhone(phone);
    if (!phoneResult.valid) {
      setPhoneError(phoneResult.error ?? "Invalid phone number");
      return;
    }

    setIsSubmitting(true);

    const whatsappMessage = buildWhatsAppMessage({
      name,
      phone,
      issueType,
      message,
    });

    setToastVisible(true);

    setTimeout(() => {
      redirectToWhatsApp(whatsappMessage);
    }, 1600);
  };

  return (
    <>
      <Toast
        visible={toastVisible}
        message="Request received! Opening WhatsApp to send your details…"
        onClose={() => setToastVisible(false)}
        duration={5000}
      />

      <div className="relative bg-gradient-to-b from-gray-50 to-white overflow-hidden pb-28 lg:pb-16">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          aria-hidden
        >
          <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-navy-100 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-navy-50 blur-3xl" />
        </div>

        <Container className="relative section-padding !pt-0">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-start">
            <AnimateOnScroll className="lg:col-span-2 space-y-5 sm:space-y-6" delay={100}>
              {contactInfo.map((info) => (
                <div
                  key={info.title}
                  className="flex gap-4 glass rounded-2xl p-5 sm:p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-navy-200 hover:-translate-y-0.5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-800 text-white shadow-sm">
                    <info.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-navy-900">{info.title}</h3>
                    <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                      {info.detail}
                    </p>
                  </div>
                </div>
              ))}

              <div className="hidden sm:flex flex-col sm:flex-row lg:flex-col gap-3 pt-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#20bd5a] hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-navy-200 bg-white/80 backdrop-blur-sm px-5 py-3.5 text-sm font-semibold text-navy-800 shadow-sm transition-all duration-200 hover:bg-navy-50 hover:border-navy-300 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <Phone className="h-5 w-5" />
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll className="lg:col-span-3" delay={200}>
              <div className="glass rounded-2xl p-6 sm:p-8 lg:p-9 shadow-xl shadow-navy-900/5">
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className={labelClass}>
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        disabled={isSubmitting}
                        className={inputClass}
                        placeholder="e.g. Rahul Kumar"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className={labelClass}>
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        disabled={isSubmitting}
                        aria-invalid={!!phoneError}
                        aria-describedby={phoneError ? "phone-error" : undefined}
                        className={`${inputClass} ${phoneError ? "border-red-400 focus:border-red-500 focus:ring-red-500/15" : ""}`}
                        placeholder="e.g. 98765 43210"
                        onChange={() => phoneError && setPhoneError("")}
                      />
                      {phoneError && (
                        <p id="phone-error" className="mt-1.5 text-xs text-red-600">
                          {phoneError}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="issueType" className={labelClass}>
                      Issue Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="issueType"
                      name="issueType"
                      required
                      disabled={isSubmitting}
                      defaultValue=""
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="" disabled>
                        Select your legal issue type
                      </option>
                      {ISSUE_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>
                      Your Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      disabled={isSubmitting}
                      className={`${inputClass} resize-none`}
                      placeholder="e.g. Need legal help regarding online fraud. Please guide me on next steps."
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy-800 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-navy-900/20 transition-all duration-200 hover:bg-navy-700 hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-500 focus-visible:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 active:scale-[0.98]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Opening WhatsApp…
                        </>
                      ) : (
                        <>
                          Submit via WhatsApp
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>

                    <a
                      href={`tel:${PHONE_TEL}`}
                      className="sm:hidden inline-flex items-center justify-center gap-2 rounded-xl border border-navy-200 bg-white px-6 py-3.5 text-sm font-semibold text-navy-800 transition-all duration-200 hover:bg-navy-50"
                    >
                      <Phone className="h-4 w-4" />
                      Call
                    </a>
                  </div>

                  <p className="text-xs text-gray-500 leading-relaxed">
                    By submitting, you will be redirected to WhatsApp with your
                    details pre-filled. Works on mobile app and WhatsApp Web on
                    desktop.
                  </p>
                </form>
              </div>
            </AnimateOnScroll>
          </div>
        </Container>
      </div>
    </>
  );
}
