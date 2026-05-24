import { WHATSAPP_NUMBER } from "../constants/contact";

export interface ContactFormData {
  name: string;
  phone: string;
  issueType: string;
  message: string;
}

export function buildWhatsAppMessage(data: ContactFormData): string {
  return `Name: ${data.name.trim()}
Phone: ${data.phone.trim()}
Issue: ${data.issueType}
Message: ${data.message.trim()}`;
}

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function redirectToWhatsApp(message: string): void {
  window.location.href = getWhatsAppUrl(message);
}
