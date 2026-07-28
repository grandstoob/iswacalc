import React from "react";
import { cn } from "@/lib/utils";

export interface RainbowButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const RainbowButton = React.forwardRef<
  HTMLButtonElement,
  RainbowButtonProps
>(({ children, className, ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={cn(
        "group relative inline-flex h-11 cursor-pointer items-center justify-center rounded-xl border-0 bg-[length:200%] px-5 py-2.5 font-medium transition-all duration-300 [background-clip:padding-box,border-box,border-box] [background-origin:border-box] [border:calc(0.08*1rem)_solid_transparent] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        // Rainbow glowing aura
        "before:absolute before:bottom-[-20%] before:left-1/2 before:z-0 before:h-[30%] before:w-[70%] before:-translate-x-1/2 before:bg-[linear-gradient(90deg,hsl(var(--color-1,0_100%_63%)),hsl(var(--color-5,90_100%_63%)),hsl(var(--color-3,210_100%_63%)),hsl(var(--color-4,195_100%_63%)),hsl(var(--color-2,270_100%_63%)))] before:bg-[length:200%] before:[filter:blur(calc(0.8*1rem))] before:animate-rainbow",
        // Light & dark gradient border background with rainbow animated stroke
        "bg-[linear-gradient(#fff,#fff),linear-gradient(#fff_0_0),linear-gradient(90deg,hsl(var(--color-1,0_100%_63%)),hsl(var(--color-5,90_100%_63%)),hsl(var(--color-3,210_100%_63%)),hsl(var(--color-4,195_100%_63%)),hsl(var(--color-2,270_100%_63%)))] text-slate-900 shadow-xl animate-rainbow",
        "dark:bg-[linear-gradient(#09090b,#09090b),linear-gradient(#09090b_0_0),linear-gradient(90deg,hsl(var(--color-1,0_100%_63%)),hsl(var(--color-5,90_100%_63%)),hsl(var(--color-3,210_100%_63%)),hsl(var(--color-4,195_100%_63%)),hsl(var(--color-2,270_100%_63%)))] dark:text-slate-100",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});

RainbowButton.displayName = "RainbowButton";
