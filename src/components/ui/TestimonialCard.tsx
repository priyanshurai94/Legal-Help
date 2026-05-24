import { Quote, Star } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  caseType: string;
  rating?: number;
}

export function TestimonialCard({
  quote,
  name,
  role,
  caseType,
  rating = 5,
}: TestimonialCardProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="group relative flex h-full flex-col glass rounded-2xl p-6 sm:p-8 shadow-sm transition-all duration-300 hover:border-navy-200 hover:shadow-xl hover:shadow-navy-900/5 hover:-translate-y-1">
      <Quote
        className="h-8 w-8 text-navy-200 transition-colors duration-300 group-hover:text-navy-300"
        aria-hidden
      />

      <div className="mt-4 flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < rating ? "fill-amber-400 text-amber-400" : "text-gray-200"
            }`}
          />
        ))}
      </div>

      <blockquote className="mt-5 flex-1 text-sm sm:text-base text-gray-600 leading-relaxed">
        &ldquo;{quote}&rdquo;
      </blockquote>

      <div className="mt-6 pt-6 border-t border-gray-100 flex items-center gap-4">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-800 text-sm font-semibold text-white ring-2 ring-navy-100 transition-transform duration-300 group-hover:scale-105"
          aria-hidden
        >
          {initials}
        </span>
        <div>
          <p className="font-display font-semibold text-navy-900">{name}</p>
          <p className="text-sm text-gray-500">{role}</p>
          <span className="mt-1.5 inline-block rounded-full bg-navy-50 px-2.5 py-0.5 text-xs font-medium text-navy-700">
            {caseType}
          </span>
        </div>
      </div>
    </article>
  );
}
