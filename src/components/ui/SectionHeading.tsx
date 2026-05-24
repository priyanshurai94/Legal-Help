interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  label,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl mb-14 lg:mb-20 ${alignClass}`}>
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
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-balance ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed text-pretty ${
            light ? "text-navy-100/90" : "text-gray-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
