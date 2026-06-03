"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import RuixenQueryBox from "./ruixen-query-box";
import RotatingEarth from "./wireframe-dotted-globe";

// Types
interface GlassEffectProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  href?: string;
  target?: string;
  onClick?: () => void;
}

interface DockIcon {
  src: string;
  alt: string;
  onClick?: () => void;
  bgClass?: string;
  iconClass?: string;
}

// Glass Effect Wrapper Component
const GlassEffect: React.FC<GlassEffectProps> = ({
  children,
  className = "",
  style = {},
  href,
  target = "_blank",
  onClick,
}) => {
  const glassStyle = {
    boxShadow: "0 6px 6px rgba(0, 0, 0, 0.2), 0 0 20px rgba(0, 0, 0, 0.1)",
    transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 2.2)",
    ...style,
  };

  const content = (
    <div
      onClick={onClick}
      className={cn(`relative flex font-semibold overflow-hidden text-black transition-all duration-700 ${className}`, (href || onClick) ? "cursor-pointer" : "")}
      style={glassStyle}
    >
      {/* Glass Layers */}
      <div
        className="absolute inset-0 z-0 overflow-hidden rounded-inherit rounded-3xl"
        style={{
          backdropFilter: "blur(3px)",
          filter: "url(#glass-distortion)",
          isolation: "isolate",
        }}
      />
      <div
        className="absolute inset-0 z-10 rounded-inherit"
        style={{ background: "rgba(255, 255, 255, 0.25)" }}
      />
      <div
        className="absolute inset-0 z-20 rounded-inherit rounded-3xl overflow-hidden"
        style={{
          boxShadow:
            "inset 2px 2px 1px 0 rgba(255, 255, 255, 0.5), inset -1px -1px 1px 1px rgba(255, 255, 255, 0.5)",
        }}
      />

      {/* Content */}
      <div className="relative z-30">{children}</div>
    </div>
  );

  return href ? (
    <a href={href} target={target} rel="noopener noreferrer" className="block">
      {content}
    </a>
  ) : (
    content
  );
};

// Dock Component
const GlassDock: React.FC<{ icons: DockIcon[]; href?: string }> = ({
  icons,
  href,
}) => (
  <GlassEffect
    href={href}
    className="rounded-3xl p-3 hover:p-4 hover:rounded-4xl"
  >
    <div className="flex items-center justify-center gap-3 rounded-3xl p-1">
      {icons.map((icon, index) => (
        <div
          key={index}
          className={cn(
            "relative w-16 h-16 rounded-[1.15rem] shadow-sm flex items-center justify-center overflow-hidden transition-all duration-700 hover:scale-110 cursor-pointer group",
            icon.bgClass || "bg-transparent"
          )}
          onClick={icon.onClick}
          style={{
            transformOrigin: "center center",
            transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 2.2)",
          }}
        >
          <img
            src={icon.src}
            alt={icon.alt}
            className={cn("w-full h-full object-cover", icon.iconClass)}
          />
        </div>
      ))}
    </div>
  </GlassEffect>
);

// Button Component
const GlassButton: React.FC<GlassEffectProps> = ({ children, href, onClick }) => {
  const content = (
    <button
      onClick={onClick}
      className={cn(
        "relative flex font-semibold overflow-hidden text-white transition-all duration-700 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl px-10 py-6 hover:px-11 hover:py-7 hover:rounded-4xl shadow-2xl items-center justify-center hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50",
        (href || onClick) ? "cursor-pointer" : ""
      )}
      style={{
        boxShadow: "0 6px 6px rgba(0, 0, 0, 0.2), 0 0 20px rgba(0, 0, 0, 0.1)",
        transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 2.2)",
      }}
    >
      <div
        className="absolute inset-0 z-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/15 opacity-40 pointer-events-none"
      />
      <div
        className="absolute inset-0 z-0 rounded-inherit overflow-hidden pointer-events-none"
        style={{
          boxShadow: "inset 1px 1px 1px 0 rgba(255, 255, 255, 0.3), inset -1px -1px 1px 0 rgba(255, 255, 255, 0.1)",
        }}
      />
      <div
        className="relative z-10 transition-all duration-700 hover:scale-95 text-xl text-white"
        style={{
          transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 2.2)",
        }}
      >
        {children}
      </div>
    </button>
  );

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block">
      {content}
    </a>
  ) : (
    content
  );
};

// SVG Filter Component
const GlassFilter: React.FC = () => (
  <svg style={{ display: "none" }}>
    <filter
      id="glass-distortion"
      x="0%"
      y="0%"
      width="100%"
      height="100%"
      filterUnits="objectBoundingBox"
    >
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.001 0.005"
        numOctaves="1"
        seed="17"
        result="turbulence"
      />
      <feComponentTransfer in="turbulence" result="mapped">
        <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
        <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
        <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
      </feComponentTransfer>
      <feGaussianBlur in="turbulence" stdDeviation="3" result="softMap" />
      <feSpecularLighting
        in="softMap"
        surfaceScale="5"
        specularConstant="1"
        specularExponent="100"
        lightingColor="white"
        result="specLight"
      >
        <fePointLight x="-200" y="-200" z="300" />
      </feSpecularLighting>
      <feComposite
        in="specLight"
        operator="arithmetic"
        k1="0"
        k2="1"
        k3="1"
        k4="0"
        result="litImage"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="softMap"
        scale="200"
        xChannelSelector="R"
        yChannelSelector="G"
      />
    </filter>
  </svg>
);
// Main Page Component
export const Component = () => {
  const [showQueryBox, setShowQueryBox] = useState(false);
  const [showGlobe, setShowGlobe] = useState(false);

  const dockIcons: DockIcon[] = [
    {
      src: "/claude-logo.png",
      alt: "Claude",
      bgClass: "bg-transparent shadow-none",
      iconClass: "scale-[1.15] object-cover",
    },
    {
      src: "/finder-logo.png",
      alt: "Finder",
      bgClass: "bg-transparent shadow-none",
      iconClass: "scale-[1.15] object-cover",
    },
    {
      src: "/gemini_icon-logo_brandlogos.jpg",
      alt: "Gemini",
      bgClass: "bg-transparent shadow-none",
      iconClass: "w-[85%] h-[85%] rounded-[0.95rem] object-cover",
    },
    {
      src: "/earth-logo.png",
      alt: "Earth",
      bgClass: "bg-[#0b132b]",
      iconClass: "scale-[0.85] object-contain",
      onClick: () => setShowGlobe(true),
    },
    {
      src: "/x-logo.svg",
      alt: "X",
      bgClass: "bg-black",
      iconClass: "scale-[0.55] object-contain invert",
    },
    {
      src: "/apple-music-logo.svg",
      alt: "Apple Music",
      bgClass: "bg-white",
      iconClass: "scale-[1.05] object-cover",
    },
  ];

  return (
    <div
      className="min-h-screen h-full flex items-center justify-center font-light relative overflow-hidden w-full bg-black"
    >
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        playsInline
        muted
        loop
        preload="auto"
        autoPlay
      >
        <source src="/dog-background.mp4" type="video/mp4" />
      </video>

      <GlassFilter />

      <div className="flex flex-col gap-6 items-center justify-center w-full z-10 min-h-[250px]">
        <div className="hidden md:block">
          <GlassDock icons={dockIcons} />
        </div>

        <div className="w-full flex justify-center px-4">
          <AnimatePresence mode="wait">
            {!showQueryBox ? (
              <motion.div
                key="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="w-full flex justify-center"
              >
                <GlassButton onClick={() => setShowQueryBox(true)}>
                  <div className="text-xl text-white">
                    <p>what is grandstoob?</p>
                  </div>
                </GlassButton>
              </motion.div>
            ) : (
              <motion.div
                key="query"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 25 }}
                className="w-full max-w-2xl"
              >
                <RuixenQueryBox onBack={() => setShowQueryBox(false)} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>     

      <AnimatePresence>
        {showGlobe && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-md"
            onClick={() => setShowGlobe(false)}
          >
            <div 
              className="relative bg-black border border-white/20 rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-4 right-4 z-50 p-2 text-white/50 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                onClick={() => setShowGlobe(false)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
              <RotatingEarth width={800} height={600} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
