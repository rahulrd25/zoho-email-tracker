import React from 'react';

export default function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Top Left: Red Rounded Box */}
      <rect x="2" y="2" width="16" height="16" rx="3" fill="#e23c3b" />
      {/* Top Right: Green Circle */}
      <circle cx="30" cy="10" r="8" fill="#00b87c" />
      {/* Bottom Left: Blue Triangle */}
      <path d="M10 22L18 36H2L10 22Z" fill="#0073e6" />
      {/* Bottom Right: Yellow Rounded Box */}
      <rect x="22" y="22" width="16" height="16" rx="8" fill="#f4b400" />
    </svg>
  );
}
