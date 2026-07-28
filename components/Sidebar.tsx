"use client";

import React from "react";
import { KeyBadge } from "./KeyBadge";
import {
  Compass,
  Calculator,
  LineChart,
  Table as TableIcon,
  BarChart3,
  Bookmark,
  Sparkles,
  Layers,
} from "lucide-react";

interface SidebarProps {
  activeSection: string;
  setActiveSection: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  setActiveSection,
}) => {
  const navItems = [
    {
      id: "essential-buttons",
      label: "1. Essential Buttons",
      icon: Compass,
      subtitle: "Navigation & basic controls",
    },
    {
      id: "menu-1-run-matrix",
      label: "2. Run-Matrix (Menu 1)",
      icon: Calculator,
      subtitle: "Fractions, negatives & powers",
    },
    {
      id: "menu-5-graphing",
      label: "3. Graphing (Menu 5)",
      icon: LineChart,
      subtitle: "y = mx + c, G-Solv, Intercepts",
    },
    {
      id: "menu-7-table",
      label: "4. Table (Menu 7)",
      icon: TableIcon,
      subtitle: "X/Y coordinate lists",
    },
    {
      id: "menu-2-statistics",
      label: "5. Statistics (Menu 2)",
      icon: BarChart3,
      subtitle: "1-VAR, Mean (x̄) & Median",
    },
  ];

  return (
    <aside className="w-full lg:w-72 flex-shrink-0 space-y-6">
      {/* Navigation Card */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 backdrop-blur-md sticky top-20 shadow-xl">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
          <div className="flex items-center gap-2 text-slate-200 font-bold text-sm">
            <Bookmark className="w-4 h-4 text-blue-400" />
            <span>Guide Sections</span>
          </div>
          <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-mono">
            5 Modules
          </span>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveSection(item.id);
                  const el = document.getElementById(item.id);
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group flex items-start gap-3 p-2.5 rounded-xl transition-all ${
                  isActive
                    ? "bg-blue-600/15 border border-blue-500/30 text-white shadow-lg shadow-blue-500/5"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent"
                }`}
              >
                <div
                  className={`mt-0.5 p-1.5 rounded-lg transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "bg-slate-800 text-slate-400 group-hover:text-slate-200 group-hover:bg-slate-700"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold tracking-tight truncate">
                    {item.label}
                  </div>
                  <div className="text-[10px] text-slate-500 truncate">
                    {item.subtitle}
                  </div>
                </div>
              </a>
            );
          })}
        </nav>

        {/* Quick Simulator Jump Card */}
        <div className="mt-6 pt-4 border-t border-slate-800">
          <a
            href="#simulator"
            className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-purple-900/40 border border-blue-500/20 text-slate-200 hover:border-blue-500/40 transition-all group"
          >
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white group-hover:text-blue-300 transition-colors">
                  Interactive Simulator
                </div>
                <div className="text-[10px] text-slate-400">Test keys live</div>
              </div>
            </div>
            <Sparkles className="w-4 h-4 text-blue-400 group-hover:rotate-12 transition-transform" />
          </a>
        </div>

        {/* Essential Buttons Quick Reference Cheat Sheet */}
        <div className="mt-6 pt-4 border-t border-slate-800">
          <div className="text-xs font-bold text-slate-300 mb-2.5 flex items-center justify-between">
            <span>Key Cheat Sheet</span>
            <span className="text-[10px] text-slate-500">Quick Reference</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-xs">
            <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
              <div className="mb-1">
                <KeyBadge variant="blue">MENU</KeyBadge>
              </div>
              <div className="text-[10px] text-slate-400">Home screen menu</div>
            </div>
            <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
              <div className="mb-1">
                <KeyBadge variant="blue">EXE</KeyBadge>
              </div>
              <div className="text-[10px] text-slate-400">Equals / Enter</div>
            </div>
            <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
              <div className="mb-1">
                <KeyBadge variant="silver">F1-F6</KeyBadge>
              </div>
              <div className="text-[10px] text-slate-400">Dynamic screen keys</div>
            </div>
            <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
              <div className="mb-1">
                <KeyBadge variant="default">X,θ,T</KeyBadge>
              </div>
              <div className="text-[10px] text-slate-400">Variable x key</div>
            </div>
            <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
              <div className="mb-1">
                <KeyBadge variant="default">(-)</KeyBadge>
              </div>
              <div className="text-[10px] text-slate-400">Negative value</div>
            </div>
            <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
              <div className="mb-1">
                <KeyBadge variant="default">■/□</KeyBadge>
              </div>
              <div className="text-[10px] text-slate-400">Fraction entry</div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
