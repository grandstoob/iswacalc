"use client";
import React, { useState } from "react";
import { KeyBadge } from "@/components/KeyBadge";
import { AnimatePresence, motion } from "framer-motion";
import { ZoomIn, Undo2 } from "lucide-react";

import { GlowEffect } from "@/components/core/glow-effect";

export interface FeatureTile {
  title: string;
  description: React.ReactNode;
  imageSrc: string;
  alt: string;
}

export default function FeatureSections() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const features: FeatureTile[] = [
    {
      title: "1. Getting Around: The Essential Buttons",
      description: (
        <span>
          Master physical controls: <KeyBadge variant="blue" description="Home menu screen">MENU</KeyBadge> home base, <KeyBadge variant="blue" description="Equals / Enter">EXE</KeyBadge> execute key, silver softkeys <KeyBadge variant="silver" description="Softkey F1">F1</KeyBadge> to <KeyBadge variant="silver" description="Softkey F6">F6</KeyBadge>, <KeyBadge variant="default" description="Universal Back button">EXIT</KeyBadge>, <KeyBadge variant="default" description="Power / Clear">AC/ON</KeyBadge>, and the <KeyBadge variant="default" description="Algebra variable key">X,θ,T</KeyBadge> variable key.
        </span>
      ),
      imageSrc: "/Getting around .png",
      alt: "Essential Buttons",
    },
    {
      title: "2. Menu 1: Run-Matrix (Your Daily Math)",
      description: (
        <span>
          Standard mode for fractions with <KeyBadge variant="default" description="Fraction button">■/□</KeyBadge>, powers with <KeyBadge variant="default" description="Exponent key font-mono font-bold">^</KeyBadge> and <KeyBadge variant="default" description="Square key">x²</KeyBadge>, and entering negative numbers using <KeyBadge variant="default" description="Negative value sign key">(-)</KeyBadge> to avoid syntax errors.
        </span>
      ),
      imageSrc: "/run matrix.png",
      alt: "Run-Matrix Mode",
    },
    {
      title: "3. Menu 5: Graphing Linear Relationships",
      description: (
        <span>
          Graph equations like <code className="bg-slate-200 dark:bg-slate-700 px-1 py-0.5 rounded text-pink-500 font-mono">y = 2x - 3</code> with <KeyBadge variant="default" description="Variable X key">X,θ,T</KeyBadge>, press <KeyBadge variant="blue" description="Lock in rule">EXE</KeyBadge>, press <KeyBadge variant="silver" description="Draw graph">F6</KeyBadge> (DRAW), and use G-Solv (<KeyBadge variant="gold" description="Shift key">Shift</KeyBadge> + <KeyBadge variant="silver" description="G-Solv menu">F5</KeyBadge>) for <KeyBadge variant="silver" description="Y-intercept">F4</KeyBadge> (Y-ICEPT) and <KeyBadge variant="silver" description="X-intercept root">F1</KeyBadge> (ROOT).
        </span>
      ),
      imageSrc: "/graphic linear.png",
      alt: "Graphing Linear Relationships",
    },
    {
      title: "4. Menu 7: Table (Building Coordinates)",
      description: (
        <span>
          Generate x/y coordinate tables before graphing by hand. Lock in with <KeyBadge variant="blue" description="Execute key">EXE</KeyBadge>, set range with <KeyBadge variant="silver" description="Set range">F5</KeyBadge> (SET), and press <KeyBadge variant="silver" description="Generate table">F6</KeyBadge> (TABLE).
        </span>
      ),
      imageSrc: "/table.png",
      alt: "Table Building Coordinates",
    },
    {
      title: "5. Menu 2: Statistics (Data Handling)",
      description: (
        <span>
          Enter list data into List 1 with <KeyBadge variant="blue" description="Enter number into List">EXE</KeyBadge>, press <KeyBadge variant="silver" description="Calc menu">F2</KeyBadge> (CALC) and <KeyBadge variant="silver" description="1-Var stats">F1</KeyBadge> (1-VAR) to read Mean (<code className="bg-slate-200 dark:bg-slate-700 px-1 py-0.5 rounded text-sky-400 font-mono">x̄</code>) and Median (<code className="bg-slate-200 dark:bg-slate-700 px-1 py-0.5 rounded text-emerald-400 font-mono">Med</code>).
        </span>
      ),
      imageSrc: "/statistics.png",
      alt: "Statistics Data Handling",
    },
  ];

  return (
    <section className="w-full py-8 px-4 overflow-y-auto">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="text-3xl font-semibold text-neutral-900 dark:text-neutral-100">
          Casio fx-CG50 Guide Features
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          Click any feature segment to zoom into the middle of the screen.
        </p>
      </div>

      {/* 5 Tile Segments */}
      <div className="flex flex-wrap items-start justify-center gap-8 max-w-6xl mx-auto">
        {features.map((feature, idx) => (
          <div
            key={idx}
            onClick={() => setActiveIdx(idx)}
            className="w-full sm:w-80 bg-white dark:bg-neutral-800/90 border border-neutral-200 dark:border-neutral-700/80 rounded-2xl p-4 shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition duration-300 flex flex-col justify-between cursor-pointer group"
          >
            <div className="overflow-hidden rounded-xl bg-slate-950 aspect-video flex items-center justify-center border border-neutral-200 dark:border-neutral-700 relative">
              <img
                className="w-full h-full object-cover object-top scale-125 rounded-lg transition-transform duration-300 group-hover:scale-135"
                src={feature.imageSrc}
                alt={feature.alt}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (feature.imageSrc.includes(" ")) {
                    target.src = feature.imageSrc.replace(/ /g, "%20");
                  }
                }}
              />
              <div className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 text-white backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4 flex-1">
              <h3 className="text-base font-semibold text-slate-800 dark:text-neutral-100 group-hover:text-blue-500 transition-colors">
                {feature.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Blurred White Backdrop Modal Overlay */}
      <AnimatePresence>
        {activeIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIdx(null)}
            className="fixed inset-0 z-[100] bg-white/80 dark:bg-white/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 cursor-pointer"
          >
            {/* Liquid Glass Return Badge with GlowEffect Color Shift Aura */}
            <div className="fixed top-8 right-8 z-[110] pointer-events-none">
              <GlowEffect
                colors={["#2563eb", "#3b82f6", "#1d4ed8", "#60a5fa"]}
                mode="colorShift"
                blur="soft"
                duration={4}
                scale={0.88}
              />
              <button className="relative flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/80 dark:bg-zinc-950/90 backdrop-blur-2xl text-slate-900 dark:text-zinc-50 font-medium text-xs shadow-2xl border border-white/90 dark:border-[#fff2f21f] outline outline-1 outline-[#fff2f21f]">
                <Undo2 className="w-4 h-4 text-blue-600 dark:text-sky-400 -scale-x-100 stroke-[2.5]" />
                <span className="font-bold tracking-tight">Click outside to return</span>
              </button>
            </div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-xl w-full bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-3xl p-6 sm:p-8 shadow-2xl relative text-slate-900 dark:text-slate-100 cursor-default"
            >
              {/* Zoomed Image Container */}
              <div className="overflow-hidden rounded-2xl bg-slate-950 h-64 sm:h-72 w-full flex items-center justify-center border border-neutral-200 dark:border-neutral-700 relative mb-6">
                <img
                  className="w-full h-full object-cover object-top scale-135 rounded-xl"
                  src={features[activeIdx].imageSrc}
                  alt={features[activeIdx].alt}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (features[activeIdx].imageSrc.includes(" ")) {
                      target.src = features[activeIdx].imageSrc.replace(/ /g, "%20");
                    }
                  }}
                />
              </div>

              {/* Title & Description */}
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {features[activeIdx].title}
              </h2>
              <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {features[activeIdx].description}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
