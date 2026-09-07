"use client";
import React, { useState } from "react";
import { KeyBadge } from "@/components/KeyBadge";
import { AnimatePresence, motion } from "framer-motion";
import { ZoomIn, Undo2 } from "lucide-react";
import { GlowEffect } from "@/components/core/glow-effect";

export interface FeatureTile {
  title: string;
  subtitle?: string;
  description: React.ReactNode;
  imageSrc: string;
  alt: string;
  interactiveStepBox?: React.ReactNode;
}

export default function FeatureSections() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const features: FeatureTile[] = [
    {
      title: "1. Basic and Advanced Navigations",
      subtitle: "Mastering physical shortcuts & setup options",
      description: (
        <div className="space-y-2">
          <p>
            You already know <KeyBadge variant="blue" description="Execute / Equals">EXE</KeyBadge> and <KeyBadge variant="blue" description="Main Menu button">MENU</KeyBadge>, but MYP upper years require deeper access:
          </p>
          <ul className="list-disc pl-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            <li>
              <KeyBadge variant="gold" description="Shift key for yellow print">SHIFT</KeyBadge> (Top left): Accesses the yellow functions printed above the keys.
            </li>
            <li>
              <KeyBadge variant="default" description="Options menu button">OPTN</KeyBadge> (Options): The most underrated button. In almost any menu, pressing this brings up advanced calculus, probability, and matrix tools.
            </li>
            <li>
              <KeyBadge variant="default" description="Variable key for algebra">X,θ,T</KeyBadge> Your standard variable key for graphing and algebra. <strong>Do not</strong> use the red ALPHA key for standard equations.
            </li>
            <li>
              <strong>SETUP (<KeyBadge variant="gold" description="Shift key">SHIFT</KeyBadge> + <KeyBadge variant="blue" description="Menu key">MENU</KeyBadge>):</strong> Vital for trigonometry. Switch angle settings between Degrees and Radians.
            </li>
          </ul>
        </div>
      ),
      imageSrc: "/images/WhatsApp Image 2026-09-03 at 7.06.21 PM.jpeg",
      alt: "The Casio fx-CG50 Hardware Overview",
    },
    {
      title: "2. Menu 1: Run-Matrix (Trig & Exact Values)",
      subtitle: "Exact surd outputs, fractions & angle setup",
      description: (
        <div className="space-y-2">
          <p>
            Standard calculations become more complex in Years 9 and 10, particularly when dealing with geometry and surds.
          </p>
          <ul className="list-disc pl-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            <li>
              <strong>Trigonometry Warning:</strong> Before calculating <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-sky-400 font-mono">sin(45)</code>, press <KeyBadge variant="gold" description="Shift key">SHIFT</KeyBadge> then <KeyBadge variant="blue" description="Menu key">MENU</KeyBadge> to open SETUP. Scroll to <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-amber-400 font-mono">Angle</code> and use <KeyBadge variant="silver" description="Softkey F1">F1</KeyBadge> for <code className="text-emerald-400 font-mono">Deg</code> (Degrees) or <KeyBadge variant="silver" description="Softkey F2">F2</KeyBadge> for <code className="text-emerald-400 font-mono">Rad</code> (Radians).
            </li>
            <li>
              <strong>Exact Values (Surds):</strong> The calculator natively outputs exact values. If you type <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-pink-400 font-mono">√8</code>, it outputs <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-pink-400 font-mono">2√2</code>. To force it into a decimal, press the <KeyBadge variant="default" description="Surd to Decimal toggle">S⇔D</KeyBadge> button located just above division.
            </li>
            <li>
              <strong>Fractions to Decimals:</strong> The <KeyBadge variant="default" description="Surd / Fraction to Decimal toggle">S⇔D</KeyBadge> button also instantly flips standard fractional answers into decimals.
            </li>
          </ul>
        </div>
      ),
      imageSrc: "/images/WhatsApp Image 2026-09-03 at 7.06.22 PM.jpeg",
      alt: "Run-Matrix Menu Photo",
    },
    {
      title: "3. Menu 5: Graphing Quadratics & Intersections",
      subtitle: "Analyzing parabolas, turning points & intersections",
      interactiveStepBox: (
        <div className="bg-slate-950 border border-slate-700/60 p-3 rounded-xl text-center my-3 shadow-inner">
          <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
            ✨ Interactive Shortcut: Launching the Graph App
          </p>
          <div className="flex items-center justify-center gap-2">
            <KeyBadge variant="blue" description="Press Menu">MENU</KeyBadge>
            <span className="text-slate-500 font-bold">→</span>
            <KeyBadge variant="default" description="Press 5 for Graph">5</KeyBadge>
            <span className="text-slate-500 font-bold">→</span>
            <KeyBadge variant="blue" description="Press EXE to Launch">EXE</KeyBadge>
          </div>
        </div>
      ),
      description: (
        <div className="space-y-2">
          <p>
            Graphing lines is easy, but you must now analyze parabolas, find where multiple functions intersect, and control your zoom window.
          </p>
          <ol className="list-decimal pl-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <li>
              <strong>Graphing a Parabola:</strong> Enter <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-pink-400 font-mono">y = x² - 4x - 5</code>. Use the <KeyBadge variant="default" description="Variable X key">X,θ,T</KeyBadge> key for <em>x</em> and the <KeyBadge variant="default" description="Square key">x²</KeyBadge> key for power. Press <KeyBadge variant="silver" description="Draw graph">F6</KeyBadge> (DRAW).
            </li>
            <li>
              <strong>Finding Vertex (Turning Point):</strong> Press <KeyBadge variant="gold" description="Shift key">SHIFT</KeyBadge> then <KeyBadge variant="silver" description="G-Solv menu">F5</KeyBadge> (G-Solv). Press <KeyBadge variant="silver" description="Find Maximum">F2</KeyBadge> (MAX) or <KeyBadge variant="silver" description="Find Minimum">F3</KeyBadge> (MIN) to find turning point coordinates.
            </li>
            <li>
              <strong>Finding Intersections:</strong> Enter second equation in <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-sky-400 font-mono">Y2 = 2x + 1</code> and press DRAW. Press <KeyBadge variant="gold" description="Shift key">SHIFT</KeyBadge> → <KeyBadge variant="silver" description="G-Solv menu">F5</KeyBadge> (G-Solv) → <KeyBadge variant="silver" description="Intersection solver">F5</KeyBadge> (ISCT). Use the arrow pad to jump between points.
            </li>
            <li>
              <strong>Zoom in &amp; out:</strong>
              <ul className="list-disc pl-4 mt-1 space-y-1.5 text-slate-600 dark:text-slate-300">
                <li>
                  <strong>Quick zoom:</strong> Press <KeyBadge variant="default" description="Plus sign key to zoom in font-bold">+</KeyBadge> to zoom in or <KeyBadge variant="default" description="Minus sign key to zoom out font-bold">–</KeyBadge> to zoom out centered on the screen.
                </li>
                <li>
                  <strong>Precision zoom:</strong> Press <KeyBadge variant="silver" description="Softkey F2 for Zoom">F2</KeyBadge> (Zoom):
                  <ul className="list-circle pl-4 mt-1 space-y-1 text-slate-500 dark:text-slate-400">
                    <li>
                      Select <KeyBadge variant="silver" description="Softkey F1 for Box zoom">F1</KeyBadge> (Box) to drag a custom zoom window around a specific area.
                    </li>
                    <li>
                      Select <KeyBadge variant="silver" description="Softkey F2 for Zoom In">F2</KeyBadge> (In) or <KeyBadge variant="silver" description="Softkey F3 for Zoom Out">F3</KeyBadge> (Out), move the pointer with the arrow keys to your target point, and press <KeyBadge variant="blue" description="Execute / Equals">EXE</KeyBadge>.
                    </li>
                    <li>
                      Select <KeyBadge variant="silver" description="Softkey F5 for Auto zoom">F5</KeyBadge> (Auto) to automatically scale the axes to fit the function.
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ol>
        </div>
      ),
      imageSrc: "/images/WhatsApp Image 2026-09-03 at 7.06.22 PM (1).jpeg",
      alt: "Graphing Menu Photo",
    },
    {
      title: "4. Menu A: Equation Solver (Algebra Cheat Code)",
      subtitle: "Simultaneous linear equations & polynomial roots",
      description: (
        <div className="space-y-2">
          <p>
            This menu is a lifesaver for checking your algebraic working in exams. From the Main Menu, highlight the Equation app (usually letter A) and press <KeyBadge variant="blue" description="Execute key">EXE</KeyBadge>.
          </p>
          <ol className="list-decimal pl-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            <li>
              <strong>Simultaneous Equations (<KeyBadge variant="silver" description="Simultaneous solver">F1</KeyBadge>):</strong> Select <code>Simultaneous</code> and choose <code>2</code> unknowns for format <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-amber-400 font-mono">ax + by = c</code>. Enter coefficients and press <KeyBadge variant="silver" description="Solve equations">F1</KeyBadge> (SOLV).
            </li>
            <li>
              <strong>Polynomial Roots (<KeyBadge variant="silver" description="Polynomial solver">F2</KeyBadge>):</strong> Select <code>Polynomial</code> and choose degree <code>2</code> (for quadratics). Enter a, b, and c values from <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-emerald-400 font-mono">ax² + bx + c = 0</code>. Press <KeyBadge variant="silver" description="Solve roots">F1</KeyBadge> (SOLV) to find x-intercepts without quadratic formula.
            </li>
          </ol>
        </div>
      ),
      imageSrc: "/images/WhatsApp Image 2026-09-03 at 7.06.21 PM (1).jpeg",
      alt: "Equation Solver Menu Photo",
    },
    {
      title: "5. Menu 2: Statistics (Standard Deviation & Bivariate)",
      subtitle: "Frequency tables, 1-VAR stats & scatter plots",
      description: (
        <div className="space-y-2">
          <p>
            Data analysis in the MYP requires understanding the spread of data and correlation between two variables.
          </p>
          <ol className="list-decimal pl-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            <li>
              <strong>Entering Frequency Tables:</strong> Enter values in <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-sky-400 font-mono">List 1</code> and frequencies in <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-sky-400 font-mono">List 2</code>. Press <KeyBadge variant="silver" description="Calc menu">F2</KeyBadge> (CALC) then <KeyBadge variant="silver" description="Set stats config">F6</KeyBadge> (SET). Change <code className="text-amber-400 font-mono">1Var XFreq</code> to <code className="text-emerald-400 font-mono">List2</code>. Press <KeyBadge variant="default" description="Exit to list screen">EXIT</KeyBadge>, then <KeyBadge variant="silver" description="1-Var calculation">F1</KeyBadge> (1-VAR).
            </li>
            <li>
              <strong>Standard Deviation:</strong> In the 1-VAR results, look for <strong>σx</strong>. This represents the population standard deviation, showing how spread out your data is from the mean.
            </li>
            <li>
              <strong>Scatter Plots & Regression:</strong> Enter independent variables in <code className="text-sky-400 font-mono">List 1</code> and dependent in <code className="text-sky-400 font-mono">List 2</code>. Press <KeyBadge variant="silver" description="Graph menu">F1</KeyBadge> (GRPH) → <KeyBadge variant="silver" description="Graph 1">F1</KeyBadge> (GRAPH1). Press <KeyBadge variant="silver" description="Calc line">F1</KeyBadge> (CALC) → <KeyBadge variant="silver" description="Linear X regression">F2</KeyBadge> (X) for linear regression.
            </li>
          </ol>
        </div>
      ),
      imageSrc: "/images/WhatsApp Image 2026-09-03 at 7.06.22 PM (3).jpeg",
      alt: "Statistics Menu Photo",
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

      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto mb-10 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
          Casio fx-CG50 Manual
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">
          Casio fx-CG50: IB MYP Guide
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed max-w-2xl mx-auto">
          In Years 9 and 10 of the IB MYP program, your mathematical toolkit expands significantly. You are now handling quadratics, trigonometry, simultaneous equations, and complex data sets. The Casio fx-CG50 is essential for verifying algebraic solutions and visualizing non-linear functions.
        </p>
      </div>

      {/* 5 Feature Tile Segments */}
      <div className="flex flex-wrap items-start justify-center gap-8 max-w-6xl mx-auto">
        {features.map((feature, idx) => (
          <div
            key={idx}
            onClick={() => setActiveIdx(idx)}
            className="w-full sm:w-80 bg-white dark:bg-neutral-800/90 border border-neutral-200 dark:border-neutral-700/80 rounded-2xl p-5 shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition duration-300 flex flex-col justify-between cursor-pointer group"
          >
            <div className="overflow-hidden rounded-xl bg-slate-950 aspect-[4/3] flex items-center justify-center border border-neutral-200 dark:border-neutral-700 relative">
              <img
                className="w-full h-full object-cover object-center scale-105 rounded-lg transition-transform duration-500 group-hover:scale-115"
                src={feature.imageSrc}
                alt={feature.alt}
              />
              <div className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 text-white backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4 flex-1">
              <h3 className="text-base font-bold text-slate-800 dark:text-neutral-100 group-hover:text-blue-500 transition-colors">
                {feature.title}
              </h3>
              {feature.interactiveStepBox}
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                {feature.description}
              </div>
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
            {/* Liquid Glass Return Badge with GlowEffect Aura */}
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
              className="max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-3xl p-6 sm:p-8 shadow-2xl relative text-slate-900 dark:text-slate-100 cursor-default"
            >
              {/* Zoomed Image Container */}
              <div className="overflow-hidden rounded-2xl bg-slate-950 h-72 sm:h-96 w-full flex items-center justify-center border border-neutral-200 dark:border-neutral-700 relative mb-6">
                <img
                  className="w-full h-full object-contain p-2 rounded-xl"
                  src={features[activeIdx].imageSrc}
                  alt={features[activeIdx].alt}
                />
              </div>

              {/* Title & Description */}
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
                {features[activeIdx].title}
              </h2>
              {features[activeIdx].interactiveStepBox}
              <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mt-4">
                {features[activeIdx].description}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
