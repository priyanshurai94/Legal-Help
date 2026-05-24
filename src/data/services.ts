import {
  FolderKanban,
  FileSearch,
  Home,
  ShieldAlert,
  ScrollText,
  UserRoundCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const services: ServiceItem[] = [
  {
    icon: FolderKanban,
    title: "Case Management & Legal Coordination",
    description:
      "Structured tracking of your case from intake to resolution with clear milestones and dedicated coordination support.",
  },
  {
    icon: FileSearch,
    title: "Evidence Collection & Documentation Support",
    description:
      "Help gathering, organizing, and preparing evidence and documents required for police, court, and official proceedings.",
  },
  {
    icon: Home,
    title: "Property, Family & Civil Dispute Help",
    description:
      "Guidance on property, inheritance, family, and civil matters including documentation review and dispute resolution paths.",
  },
  {
    icon: ShieldAlert,
    title: "Cyber Fraud, Police & Criminal Case Assistance",
    description:
      "Support for cyber fraud victims and criminal matters — complaints, FIR guidance, and liaison with authorities.",
  },
  {
    icon: ScrollText,
    title: "Legal Notice, Complaint & Court Filing Support",
    description:
      "Assistance drafting legal notices, complaints, and court filings with proper format and procedural compliance.",
  },
  {
    icon: UserRoundCheck,
    title: "Advocate Consultation & Case Guidance",
    description:
      "Connect with qualified advocates for consultation, case strategy, and ongoing guidance tailored to your matter.",
  },
];
