"use client";

import React, { useState } from "react";
import { Search, Calculator, BookOpen, Layers, CheckCircle2, ChevronDown } from "lucide-react";

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  completedStepsCount: number;
  totalStepsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  setSearchQuery,
  completedStepsCount,
  totalStepsCount,
}) => {
  const [selectedModel, setSelectedModel] = useState("Casio fx-CG50");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const progressPercent = totalStepsCount > 0 
    ? Math.round((completedStepsCount / totalStepsCount) * 100) 
    : 0;

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo and Model Picker */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-blue-400 bg-clip-text text-transparent">
                IB CalcGuide
              </span>
              <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase">
                Year 8 MYP
              </span>
            </div>

            {/* Model selector dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors font-medium"
              >
                <span>{selectedModel}</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-slate-900 border border-slate-800 rounded-lg shadow-xl py-1 z-50 text-xs">
                  <div className="px-3 py-1 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                    Select Calculator
                  </div>
                  <button
                    onClick={() => { setSelectedModel("Casio fx-CG50"); setIsDropdownOpen(false); }}
                    className={`w-full text-left px-3 py-1.5 flex items-center justify-between hover:bg-slate-800 transition-colors ${selectedModel === "Casio fx-CG50" ? "text-blue-400 font-semibold" : "text-slate-300"}`}
                  >
                    <span>Casio fx-CG50</span>
                    <span className="text-[10px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded">Active</span>
                  </button>
                  <button
                    onClick={() => { setSelectedModel("TI-Nspire CX II (Coming Soon)"); setIsDropdownOpen(false); }}
                    className="w-full text-left px-3 py-1.5 text-slate-500 hover:bg-slate-800/50 cursor-not-allowed flex items-center justify-between"
                  >
                    <span>TI-Nspire CX II</span>
                    <span className="text-[10px] text-slate-600">Soon</span>
                  </button>
                  <button
                    onClick={() => { setSelectedModel("HP Prime (Coming Soon)"); setIsDropdownOpen(false); }}
                    className="w-full text-left px-3 py-1.5 text-slate-500 hover:bg-slate-800/50 cursor-not-allowed flex items-center justify-between"
                  >
                    <span>HP Prime</span>
                    <span className="text-[10px] text-slate-600">Soon</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Search Input */}
        <div className="flex-1 max-w-md hidden sm:block">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search guide (e.g. y-intercept, G-Solv, fractions, 1-VAR)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/90 border border-slate-800 rounded-full pl-9 pr-4 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-300"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* User Progress Indicator */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <div className="text-left">
              <div className="text-[10px] text-slate-400">Mastery Progress</div>
              <div className="font-semibold text-slate-200">
                {completedStepsCount}/{totalStepsCount} ({progressPercent}%)
              </div>
            </div>
          </div>

          <a
            href="#simulator"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Interactive Simulator</span>
          </a>
        </div>
      </div>

      {/* Mobile search bar */}
      <div className="px-4 pb-3 sm:hidden">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search guide..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>
    </header>
  );
};
