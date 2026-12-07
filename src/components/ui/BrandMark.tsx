import React from "react";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "h-11 w-11" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="deccan-umbrella-grad" x1="60" y1="20" x2="60" y2="45" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
        <linearGradient id="deccan-navy-grad" x1="60" y1="50" x2="60" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#13316C" />
          <stop offset="100%" stopColor="#0B1F3A" />
        </linearGradient>
      </defs>

      {/* Rounded Square Frame */}
      <rect
        x="4"
        y="4"
        width="112"
        height="112"
        rx="20"
        fill="#FFFFFF"
        stroke="#0B1F3A"
        strokeWidth="4"
      />

      {/* Umbrella Top Finial & Stem */}
      <path
        d="M60 13V22"
        stroke="#0B1F3A"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M60 40V49"
        stroke="#0B1F3A"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* 4-Panel Crimson Umbrella Canopy */}
      <path
        d="M60 20C39 20 25 30 20 43.5C26 39 34 39 40 43.5C46.5 38.5 53.5 38.5 60 43.5C66.5 38.5 73.5 38.5 80 43.5C86 39 94 39 100 43.5C95 30 81 20 60 20Z"
        fill="url(#deccan-umbrella-grad)"
      />

      {/* Crisp White Umbrella Ribs */}
      <path
        d="M60 20.5C48 26 42 33.5 40 43"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M60 20.5V43"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M60 20.5C72 26 78 33.5 80 43"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Classic Slab-Serif 'D' in Executive Navy */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M27 52H64.5C82.5 52 93 61.5 93 76C93 90.5 82.5 100 64.5 100H27V92.5H35V59.5H27V52ZM49 60V92H62.5C72.5 92 78.5 86 78.5 76C78.5 66 72.5 60 62.5 60H49Z"
        fill="url(#deccan-navy-grad)"
      />
    </svg>
  );
}

