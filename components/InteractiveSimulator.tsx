"use client";

import React, { useState } from "react";
import { KeyBadge } from "./KeyBadge";
import { Play, RotateCcw, Monitor, Sparkles, CheckCircle2 } from "lucide-react";

export const InteractiveSimulator: React.FC = () => {
  const [activeMode, setActiveMode] = useState<"run" | "graph" | "table" | "stats">("graph");
  const [equation, setEquation] = useState("2x - 3");
  const [statsInput, setStatsInput] = useState("12, 15, 18, 22, 25");
  const [isDrawn, setIsDrawn] = useState(true);
  const [gsolvMode, setGsolvMode] = useState<"none" | "y-icept" | "root">("none");

  // Statistical calculations
  const parsedStats = statsInput
    .split(",")
    .map((s) => parseFloat(s.trim()))
    .filter((n) => !isNaN(n));

  const mean =
    parsedStats.length > 0
      ? (parsedStats.reduce((a, b) => a + b, 0) / parsedStats.length).toFixed(2)
      : "0";

  const sortedStats = [...parsedStats].sort((a, b) => a - b);
  const mid = Math.floor(sortedStats.length / 2);
  const median =
    sortedStats.length > 0
      ? sortedStats.length % 2 !== 0
        ? sortedStats[mid]
        : ((sortedStats[mid - 1] + sortedStats[mid]) / 2).toFixed(2)
      : "0";

  return (
    <div id="simulator" className="scroll-mt-24 my-10 bg-slate-900/80 border border-blue-500/30 rounded-3xl p-6 shadow-2xl backdrop-blur-xl relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-blue-400 font-semibold text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Simulator</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight mt-1">
            Casio fx-CG50 Live LCD & Keypad Playground
          </h3>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-slate-950/80 border border-slate-800 rounded-xl">
          <button
            onClick={() => setActiveMode("run")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeMode === "run"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Run-Matrix (1)
          </button>
          <button
            onClick={() => setActiveMode("graph")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeMode === "graph"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Graph (5)
          </button>
          <button
            onClick={() => setActiveMode("table")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeMode === "table"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Table (7)
          </button>
          <button
            onClick={() => setActiveMode("stats")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeMode === "stats"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Statistics (2)
          </button>
        </div>
      </div>

      {/* Main Grid: Screen on Left, Controls on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LCD Screen Display Frame */}
        <div className="lg:col-span-7 bg-slate-950 border-4 border-slate-800 rounded-2xl p-4 shadow-inner font-mono text-emerald-400 min-h-[320px] flex flex-col justify-between relative overflow-hidden">
          {/* Top Status Bar */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2 mb-2">
            <span className="font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Monitor className="w-3.5 h-3.5 text-blue-400" />
              CASIO LCD Screen • Mode [{activeMode.toUpperCase()}]
            </span>
            <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-emerald-400 font-mono">
              DEG • REAL
            </span>
          </div>

          {/* Screen Body Content based on Active Mode */}
          <div className="flex-1 flex flex-col justify-center py-2">
            {activeMode === "run" && (
              <div className="space-y-4 text-sm font-mono text-slate-200">
                <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">Fraction calculation:</div>
                  <div className="flex items-center gap-2">
                    <span className="text-blue-400">3/4 + 1/2</span>
                    <span className="text-slate-500">=</span>
                    <span className="text-emerald-400 font-bold">5/4 (1.25)</span>
                  </div>
                </div>
                <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">Negative Number check:</div>
                  <div className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold">(-5)</span>
                    <span className="text-slate-400">+ 10 =</span>
                    <span className="text-emerald-400 font-bold">5</span>
                  </div>
                </div>
              </div>
            )}

            {activeMode === "graph" && (
              <div className="relative w-full h-56 bg-slate-900 rounded-xl border border-slate-800 overflow-hidden flex flex-col justify-between">
                {/* SVG Coordinate Grid */}
                <svg className="absolute inset-0 w-full h-full text-slate-700" viewBox="-10 -10 20 20">
                  {/* Grid lines */}
                  {Array.from({ length: 21 }).map((_, i) => {
                    const pos = i - 10;
                    return (
                      <React.Fragment key={i}>
                        <line x1={pos} y1="-10" x2={pos} y2="10" stroke="currentColor" strokeWidth="0.05" opacity="0.3" />
                        <line x1="-10" y1={pos} x2="10" y2={pos} stroke="currentColor" strokeWidth="0.05" opacity="0.3" />
                      </React.Fragment>
                    );
                  })}
                  {/* Axes */}
                  <line x1="-10" y1="0" x2="10" y2="0" stroke="#64748b" strokeWidth="0.3" />
                  <line x1="0" y1="-10" x2="0" y2="10" stroke="#64748b" strokeWidth="0.3" />

                  {/* Line y = 2x - 3 (In SVG coords, y is inverted so y = -(2x - 3)) */}
                  {isDrawn && (
                    <line
                      x1="-3.5"
                      y1="10"
                      x2="6.5"
                      y2="-10"
                      stroke="#38bdf8"
                      strokeWidth="0.6"
                      className="animate-in fade-in duration-500"
                    />
                  )}

                  {/* G-Solv Y-Intercept Marker (0, -3) */}
                  {gsolvMode === "y-icept" && (
                    <g className="animate-bounce">
                      <circle cx="0" cy="3" r="0.8" fill="#e11d48" />
                      <circle cx="0" cy="3" r="1.4" fill="none" stroke="#f43f5e" strokeWidth="0.2" />
                    </g>
                  )}

                  {/* G-Solv Root Marker (1.5, 0) */}
                  {gsolvMode === "root" && (
                    <g className="animate-bounce">
                      <circle cx="1.5" cy="0" r="0.8" fill="#10b981" />
                      <circle cx="1.5" cy="0" r="1.4" fill="none" stroke="#34d399" strokeWidth="0.2" />
                    </g>
                  )}
                </svg>

                {/* Top overlay label */}
                <div className="relative z-10 p-2 text-xs font-semibold text-slate-200 bg-slate-950/70 backdrop-blur flex justify-between items-center">
                  <span>Graph Y1 = {equation}</span>
                  {gsolvMode === "y-icept" && (
                    <span className="text-rose-400 text-[10px] bg-rose-950/80 px-2 py-0.5 rounded border border-rose-800">
                      Y-ICEPT: X=0, Y=-3
                    </span>
                  )}
                  {gsolvMode === "root" && (
                    <span className="text-emerald-400 text-[10px] bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                      ROOT: X=1.5, Y=0
                    </span>
                  )}
                </div>
              </div>
            )}

            {activeMode === "table" && (
              <div className="bg-slate-900 rounded-xl border border-slate-800 p-3 text-xs">
                <div className="text-slate-300 font-bold mb-2">Table: Y1 = {equation}</div>
                <div className="grid grid-cols-2 bg-slate-950 rounded border border-slate-800 divide-x divide-slate-800">
                  <div className="p-2 text-center text-slate-400 font-bold bg-slate-900/50">X</div>
                  <div className="p-2 text-center text-blue-400 font-bold bg-slate-900/50">Y1</div>
                  {[-3, -2, -1, 0, 1, 2, 3].map((xVal) => (
                    <React.Fragment key={xVal}>
                      <div className="p-1.5 text-center text-slate-300">{xVal}</div>
                      <div className="p-1.5 text-center text-emerald-400 font-bold">
                        {2 * xVal - 3}
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            {activeMode === "stats" && (
              <div className="bg-slate-900 rounded-xl border border-slate-800 p-3 text-xs space-y-3">
                <div className="text-slate-300 font-bold flex justify-between">
                  <span>1-Variable Statistics</span>
                  <span className="text-slate-500">List 1</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800 space-y-1.5 font-mono">
                  <div className="flex justify-between items-center text-emerald-400">
                    <span>x̄ (Mean):</span>
                    <span className="font-bold text-sm">{mean}</span>
                  </div>
                  <div className="flex justify-between items-center text-sky-400">
                    <span>Med (Median):</span>
                    <span className="font-bold text-sm">{median}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-400 text-[11px]">
                    <span>n (Data count):</span>
                    <span>{parsedStats.length}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Screen Softkeys (F1 - F6) Bar */}
          <div className="pt-2 border-t border-slate-800 grid grid-cols-6 gap-1 text-center text-[10px] font-bold text-slate-300">
            {activeMode === "graph" ? (
              <>
                <button
                  onClick={() => setGsolvMode("root")}
                  className={`py-1 rounded border ${
                    gsolvMode === "root"
                      ? "bg-emerald-600 text-white border-emerald-500"
                      : "bg-slate-900 border-slate-800 hover:bg-slate-800"
                  }`}
                >
                  F1: ROOT
                </button>
                <button className="py-1 rounded bg-slate-900 border border-slate-800 opacity-50">
                  F2: MIN
                </button>
                <button className="py-1 rounded bg-slate-900 border border-slate-800 opacity-50">
                  F3: MAX
                </button>
                <button
                  onClick={() => setGsolvMode("y-icept")}
                  className={`py-1 rounded border ${
                    gsolvMode === "y-icept"
                      ? "bg-rose-600 text-white border-rose-500"
                      : "bg-slate-900 border-slate-800 hover:bg-slate-800"
                  }`}
                >
                  F4: Y-ICEPT
                </button>
                <button className="py-1 rounded bg-slate-900 border border-slate-800 hover:bg-slate-800 text-amber-400">
                  F5: G-Solv
                </button>
                <button
                  onClick={() => setIsDrawn(!isDrawn)}
                  className="py-1 rounded bg-blue-600 text-white border border-blue-500 hover:bg-blue-500"
                >
                  F6: DRAW
                </button>
              </>
            ) : activeMode === "stats" ? (
              <>
                <button className="py-1 rounded bg-blue-600 text-white border border-blue-500">
                  F1: 1-VAR
                </button>
                <button className="py-1 rounded bg-slate-900 border border-slate-800 text-slate-400">
                  F2: CALC
                </button>
                <button className="py-1 rounded bg-slate-900 border border-slate-800 opacity-50">
                  F3: SET
                </button>
                <button className="py-1 rounded bg-slate-900 border border-slate-800 opacity-50">
                  F4: GRPH
                </button>
                <button className="py-1 rounded bg-slate-900 border border-slate-800 opacity-50">
                  F5: DIST
                </button>
                <button className="py-1 rounded bg-slate-900 border border-slate-800 opacity-50">
                  F6: LIST
                </button>
              </>
            ) : (
              <>
                <span className="py-1 rounded bg-slate-900 border border-slate-800 text-slate-500">
                  F1
                </span>
                <span className="py-1 rounded bg-slate-900 border border-slate-800 text-slate-500">
                  F2
                </span>
                <span className="py-1 rounded bg-slate-900 border border-slate-800 text-slate-500">
                  F3
                </span>
                <span className="py-1 rounded bg-slate-900 border border-slate-800 text-slate-500">
                  F4
                </span>
                <span className="py-1 rounded bg-slate-900 border border-slate-800 text-slate-500">
                  F5
                </span>
                <span className="py-1 rounded bg-slate-900 border border-slate-800 text-slate-500">
                  F6
                </span>
              </>
            )}
          </div>
        </div>

        {/* Interactive Controls & Key Inputs */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4">
            <h4 className="text-xs font-bold uppercase text-slate-300 tracking-wider mb-3 flex items-center justify-between">
              <span>Simulated Key Inputs</span>
              <span className="text-[10px] text-blue-400 font-mono">Try Keys</span>
            </h4>

            {activeMode === "graph" && (
              <div className="space-y-3">
                <label className="block text-xs text-slate-400">
                  Enter Linear Equation (Y1):
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={equation}
                    onChange={(e) => setEquation(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    onClick={() => setIsDrawn(true)}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition-all"
                  >
                    Graph
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  <span className="text-[10px] text-slate-500 self-center">Press:</span>
                  <KeyBadge variant="default" description="Variable key for x">
                    X,θ,T
                  </KeyBadge>
                  <KeyBadge variant="blue" description="Draw graph">
                    EXE
                  </KeyBadge>
                  <KeyBadge variant="silver" description="F6 DRAW">
                    F6
                  </KeyBadge>
                  <KeyBadge variant="gold" description="G-Solv Menu">
                    Shift + F5
                  </KeyBadge>
                </div>
              </div>
            )}

            {activeMode === "stats" && (
              <div className="space-y-3">
                <label className="block text-xs text-slate-400">
                  Data Values (List 1):
                </label>
                <input
                  type="text"
                  value={statsInput}
                  onChange={(e) => setStatsInput(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
                />
                <div className="flex flex-wrap gap-1.5 pt-2">
                  <span className="text-[10px] text-slate-500 self-center">Press:</span>
                  <KeyBadge variant="blue" description="Enter number into List">
                    EXE
                  </KeyBadge>
                  <KeyBadge variant="silver" description="F2 CALC menu">
                    F2
                  </KeyBadge>
                  <KeyBadge variant="silver" description="F1 1-Variable Statistics">
                    F1
                  </KeyBadge>
                </div>
              </div>
            )}

            {(activeMode === "run" || activeMode === "table") && (
              <div className="space-y-3">
                <p className="text-xs text-slate-400">
                  Use the key shortcuts below to simulate calculator entry in this mode.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <KeyBadge variant="default" description="Fraction button">
                    ■/□
                  </KeyBadge>
                  <KeyBadge variant="default" description="Negative value sign">
                    (-)
                  </KeyBadge>
                  <KeyBadge variant="default" description="Square key">
                    x²
                  </KeyBadge>
                  <KeyBadge variant="default" description="Exponent power key">
                    ^
                  </KeyBadge>
                  <KeyBadge variant="blue" description="Execute calculation">
                    EXE
                  </KeyBadge>
                </div>
              </div>
            )}
          </div>

          {/* Quick Tip Box */}
          <div className="p-3.5 rounded-xl bg-blue-950/40 border border-blue-800/40 flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-slate-300">
              <span className="font-bold text-white">Pro Tip:</span> Tap the silver{" "}
              <KeyBadge variant="silver">F1</KeyBadge> to <KeyBadge variant="silver">F6</KeyBadge> keys on screen to trigger calculator soft-functions dynamically.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
