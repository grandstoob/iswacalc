"use client";

import React, { useState } from "react";

interface KeyBadgeProps {
  children: React.ReactNode;
  variant?: "blue" | "silver" | "default" | "gold" | "red";
  description?: string;
  className?: string;
}

export const KeyBadge: React.FC<KeyBadgeProps> = ({
  children,
  variant = "default",
  description,
  className = "",
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  const variantStyles = {
    blue: "bg-blue-600 hover:bg-blue-500 text-white border-blue-700 shadow-[0_3px_0_#0d47a1] active:shadow-[0_1px_0_#0d47a1] active:translate-y-[2px]",
    silver: "bg-gray-600 hover:bg-gray-500 text-gray-100 border-gray-500 shadow-[0_3px_0_#1f2937] active:shadow-[0_1px_0_#1f2937] active:translate-y-[2px]",
    gold: "bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold border-amber-600 shadow-[0_3px_0_#b45309] active:shadow-[0_1px_0_#b45309] active:translate-y-[2px]",
    red: "bg-rose-600 hover:bg-rose-500 text-white border-rose-700 shadow-[0_3px_0_#881337] active:shadow-[0_1px_0_#881337] active:translate-y-[2px]",
    default: "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-600 shadow-[0_3px_0_#0f172a] active:shadow-[0_1px_0_#0f172a] active:translate-y-[2px]",
  };

  return (
    <span className="relative inline-block mx-0.5 my-0.5">
      <button
        type="button"
        onMouseEnter={() => description && setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onClick={() => description && setShowTooltip(!showTooltip)}
        className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded font-mono text-xs font-semibold uppercase tracking-wider border transition-all duration-150 cursor-pointer select-none ${variantStyles[variant]} ${className}`}
      >
        {children}
      </button>

      {showTooltip && description && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-slate-900 text-slate-100 text-xs rounded-md shadow-xl border border-slate-700 whitespace-nowrap z-50 animate-in fade-in zoom-in-95 duration-150 pointer-events-none">
          {description}
          <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-slate-900" />
        </span>
      )}
    </span>
  );
};
