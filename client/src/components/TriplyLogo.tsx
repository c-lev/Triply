import React from "react";

export default function TriplyLogo() {
  return (
    <svg width="120" height="120" viewBox="0 0 512 512">
      
      <defs>
        <linearGradient id="main" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>

        <filter id="shadow">
          <feDropShadow dx="0" dy="10" stdDeviation="15" floodColor="#000" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* PIN */}
      <path
        filter="url(#shadow)"
        d="M256 40C170 40 100 110 100 200C100 330 256 480 256 480C256 480 412 330 412 200C412 110 342 40 256 40Z"
        fill="url(#main)"
      />

      {/* T */}
      <rect x="170" y="140" width="172" height="40" rx="20" fill="white" />
      <rect x="236" y="180" width="40" height="170" rx="20" fill="white" />
    </svg>
  );
}