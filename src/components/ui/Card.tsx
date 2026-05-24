import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm ${
        hover
          ? "transition-all duration-300 hover:border-navy-200 hover:shadow-md hover:-translate-y-0.5"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
