import { Container } from "./Container";
import { AnimateOnScroll } from "./AnimateOnScroll";

interface PageHeaderProps {
  label?: string;
  title: string;
  description?: string;
  light?: boolean;
}

export function PageHeader({
  label,
  title,
  description,
  light = false,
}: PageHeaderProps) {
  return (
    <div
      className={`relative pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 overflow-hidden ${
        light
          ? "bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900"
          : "bg-gradient-to-b from-gray-50 to-white"
      }`}
    >
      {!light && (
        <div
          className="pointer-events-none absolute top-0 right-0 h-72 w-72 rounded-full bg-navy-100/80 blur-3xl"
          aria-hidden
        />
      )}
      {light && (
        <div className="pointer-events-none absolute inset-0 opacity-10" aria-hidden>
          <div className="absolute top-10 right-10 h-64 w-64 rounded-full bg-white blur-3xl" />
        </div>
      )}

      <Container className="relative">
        <AnimateOnScroll>
          <div className="max-w-3xl">
            {label && (
              <span
                className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-widest mb-4 ${
                  light
                    ? "bg-white/10 text-navy-100 border border-white/15"
                    : "bg-navy-50 text-navy-700 border border-navy-100"
                }`}
              >
                {label}
              </span>
            )}
            <h1
              className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance leading-tight ${
                light ? "text-white" : "text-navy-900"
              }`}
            >
              {title}
            </h1>
            {description && (
              <p
                className={`mt-5 text-base sm:text-lg leading-relaxed max-w-2xl ${
                  light ? "text-navy-100/90" : "text-gray-600"
                }`}
              >
                {description}
              </p>
            )}
          </div>
        </AnimateOnScroll>
      </Container>
    </div>
  );
}
