"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, X, Delete, GripHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuickCalculatorModal({ isOpen, onClose }: QuickCalculatorModalProps) {
  const [display, setDisplay] = useState("0");
  const [equation, setEquation] = useState("");
  const [isFinished, setIsFinished] = useState(false);

  if (!isOpen) return null;

  const handleDigit = (digit: string) => {
    if (isFinished) {
      setDisplay(digit);
      setEquation(digit);
      setIsFinished(false);
      return;
    }
    if (display === "0" && digit !== ".") {
      setDisplay(digit);
      setEquation(equation + digit);
    } else {
      if (digit === "." && display.includes(".")) return;
      setDisplay(display + digit);
      setEquation(equation + digit);
    }
  };

  const handleOperator = (op: string) => {
    setIsFinished(false);
    if (!equation && display === "0") return;
    const lastChar = equation.slice(-1);
    if (["+", "-", "*", "/"].includes(lastChar)) {
      setEquation(equation.slice(0, -1) + op);
    } else {
      setEquation(equation + op);
    }
    setDisplay("0");
  };

  const handleClear = () => {
    setDisplay("0");
    setEquation("");
    setIsFinished(false);
  };

  const handleBackspace = () => {
    if (isFinished) {
      handleClear();
      return;
    }
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
      setEquation(equation.slice(0, -1));
    } else {
      setDisplay("0");
      setEquation(equation.slice(0, -1));
    }
  };

  const handleCalculate = () => {
    if (!equation) return;
    try {
      // Safe mathematical evaluation
      const sanitized = equation.replace(/×/g, "*").replace(/÷/g, "/");
      // eslint-disable-next-line no-new-func
      const result = Function(`"use strict"; return (${sanitized})`)();
      if (isNaN(result) || !isFinite(result)) {
        setDisplay("Error");
      } else {
        const formatted = Number(result.toFixed(6)).toString();
        setDisplay(formatted);
        setEquation(formatted);
        setIsFinished(true);
      }
    } catch {
      setDisplay("Error");
    }
  };

  return (
    <motion.div
      drag
      dragMomentum={false}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      className="fixed top-20 right-10 z-[300] w-72 bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden text-white"
    >
      {/* Draggable Header */}
      <div className="bg-slate-800/80 px-4 py-3 flex items-center justify-between cursor-grab active:cursor-grabbing border-b border-slate-700/50 select-none">
        <div className="flex items-center gap-2">
          <GripHorizontal className="w-4 h-4 text-slate-400" />
          <Calculator className="w-4 h-4 text-blue-400" />
          <span className="font-bold text-xs tracking-wider text-slate-200 uppercase">Quick GDC</span>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/60 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Display Screen */}
      <div className="p-4 bg-slate-950/80 text-right border-b border-slate-800 flex flex-col justify-end min-h-[76px]">
        <div className="text-xs text-slate-400 font-mono h-4 overflow-hidden truncate">
          {equation || " "}
        </div>
        <div className="text-2xl font-bold font-mono text-blue-400 overflow-hidden truncate tracking-tight">
          {display}
        </div>
      </div>

      {/* Keypad Grid */}
      <div className="p-3 grid grid-cols-4 gap-2 bg-slate-900/90 text-sm font-bold font-mono">
        <button
          onClick={handleClear}
          className="col-span-2 py-2.5 rounded-xl bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 border border-rose-500/30 transition-all cursor-pointer"
        >
          C
        </button>
        <button
          onClick={handleBackspace}
          className="py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition-all flex items-center justify-center cursor-pointer"
        >
          <Delete className="w-4 h-4" />
        </button>
        <button
          onClick={() => handleOperator("/")}
          className="py-2.5 rounded-xl bg-blue-600/30 text-blue-400 hover:bg-blue-600/50 border border-blue-500/40 transition-all cursor-pointer"
        >
          ÷
        </button>

        <button
          onClick={() => handleDigit("7")}
          className="py-2.5 rounded-xl bg-slate-800/80 text-white hover:bg-slate-700 border border-slate-700/60 transition-all cursor-pointer"
        >
          7
        </button>
        <button
          onClick={() => handleDigit("8")}
          className="py-2.5 rounded-xl bg-slate-800/80 text-white hover:bg-slate-700 border border-slate-700/60 transition-all cursor-pointer"
        >
          8
        </button>
        <button
          onClick={() => handleDigit("9")}
          className="py-2.5 rounded-xl bg-slate-800/80 text-white hover:bg-slate-700 border border-slate-700/60 transition-all cursor-pointer"
        >
          9
        </button>
        <button
          onClick={() => handleOperator("*")}
          className="py-2.5 rounded-xl bg-blue-600/30 text-blue-400 hover:bg-blue-600/50 border border-blue-500/40 transition-all cursor-pointer"
        >
          ×
        </button>

        <button
          onClick={() => handleDigit("4")}
          className="py-2.5 rounded-xl bg-slate-800/80 text-white hover:bg-slate-700 border border-slate-700/60 transition-all cursor-pointer"
        >
          4
        </button>
        <button
          onClick={() => handleDigit("5")}
          className="py-2.5 rounded-xl bg-slate-800/80 text-white hover:bg-slate-700 border border-slate-700/60 transition-all cursor-pointer"
        >
          5
        </button>
        <button
          onClick={() => handleDigit("6")}
          className="py-2.5 rounded-xl bg-slate-800/80 text-white hover:bg-slate-700 border border-slate-700/60 transition-all cursor-pointer"
        >
          6
        </button>
        <button
          onClick={() => handleOperator("-")}
          className="py-2.5 rounded-xl bg-blue-600/30 text-blue-400 hover:bg-blue-600/50 border border-blue-500/40 transition-all cursor-pointer"
        >
          -
        </button>

        <button
          onClick={() => handleDigit("1")}
          className="py-2.5 rounded-xl bg-slate-800/80 text-white hover:bg-slate-700 border border-slate-700/60 transition-all cursor-pointer"
        >
          1
        </button>
        <button
          onClick={() => handleDigit("2")}
          className="py-2.5 rounded-xl bg-slate-800/80 text-white hover:bg-slate-700 border border-slate-700/60 transition-all cursor-pointer"
        >
          2
        </button>
        <button
          onClick={() => handleDigit("3")}
          className="py-2.5 rounded-xl bg-slate-800/80 text-white hover:bg-slate-700 border border-slate-700/60 transition-all cursor-pointer"
        >
          3
        </button>
        <button
          onClick={() => handleOperator("+")}
          className="py-2.5 rounded-xl bg-blue-600/30 text-blue-400 hover:bg-blue-600/50 border border-blue-500/40 transition-all cursor-pointer"
        >
          +
        </button>

        <button
          onClick={() => handleDigit("0")}
          className="col-span-2 py-2.5 rounded-xl bg-slate-800/80 text-white hover:bg-slate-700 border border-slate-700/60 transition-all cursor-pointer"
        >
          0
        </button>
        <button
          onClick={() => handleDigit(".")}
          className="py-2.5 rounded-xl bg-slate-800/80 text-white hover:bg-slate-700 border border-slate-700/60 transition-all cursor-pointer"
        >
          .
        </button>
        <button
          onClick={handleCalculate}
          className="py-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
        >
          =
        </button>
      </div>
    </motion.div>
  );
}
