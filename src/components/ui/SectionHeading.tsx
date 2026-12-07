import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div className={isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div className={`inline-flex items-center gap-2.5 ${isCenter ? "justify-center" : ""}`}>
        <span className="h-0.5 w-6 bg-[#B91C1C]" aria-hidden="true" />
        <span
          className={`font-mono text-xs font-semibold uppercase tracking-[0.18em] ${
            isDark ? "text-[#FCA5A5]" : "text-[#B91C1C]"
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-[1.14] ${
          isDark ? "text-white" : "text-[#0B1F3A]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-[#CBD5E1]" : "text-[#475569]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
