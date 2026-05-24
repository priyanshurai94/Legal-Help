import { ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function ServiceCard({ icon: Icon, title, description }: ServiceCardProps) {
  return (
    <article className="group relative flex h-full flex-col glass rounded-2xl p-6 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-navy-200 hover:shadow-xl hover:shadow-navy-900/5">
      {/* Hover gradient accent */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-navy-700 to-navy-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden
      />

      <div className="flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-navy-50 to-navy-100/80 text-navy-800 ring-1 ring-navy-100 transition-all duration-300 group-hover:from-navy-800 group-hover:to-navy-700 group-hover:text-white group-hover:ring-navy-700 group-hover:shadow-lg group-hover:shadow-navy-900/20">
          <Icon className="h-6 w-6" strokeWidth={1.75} />
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-400 transition-all duration-300 group-hover:border-navy-200 group-hover:bg-navy-50 group-hover:text-navy-800">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>

      <h3 className="mt-6 text-lg font-semibold leading-snug text-navy-900 transition-colors duration-300 group-hover:text-navy-800">
        {title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
        {description}
      </p>
    </article>
  );
}
