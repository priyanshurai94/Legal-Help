import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}

export function Section({ id, children, className = "", dark = false }: SectionProps) {
  return (
    <section
      id={id}
      className={`section-padding scroll-mt-24 ${dark ? "" : ""} ${className}`}
    >
      {children}
    </section>
  );
}
