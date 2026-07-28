"use client";

import React, { useState } from "react";
import { KeyBadge } from "./KeyBadge";
import {
  CheckCircle,
  Circle,
  AlertTriangle,
  Lightbulb,
  Maximize2,
  X,
  Sparkles,
} from "lucide-react";

export interface StepItem {
  id: string;
  text: React.ReactNode;
}

export interface GuideSectionProps {
  id: string;
  number: number;
  title: string;
  introText: string;
  imageSrc: string;
  imageAlt: string;
  fallbackImageSrc?: string;
  steps: StepItem[];
  tips?: {
    type: "warning" | "tip" | "info";
    title: string;
    content: React.ReactNode;
  }[];
  completedSteps: Record<string, boolean>;
  toggleStep: (stepId: string) => void;
}

export const GuideSection: React.FC<GuideSectionProps> = ({
  id,
  number,
  title,
  introText,
  imageSrc,
  imageAlt,
  fallbackImageSrc,
  steps,
  tips = [],
  completedSteps,
  toggleStep,
}) => {
  const [isImageZoomed, setIsImageZoomed] = useState(false);
  const [currentImg, setCurrentImg] = useState(imageSrc);

  const sectionCompletedCount = steps.filter((s) => completedSteps[s.id]).length;
  const isAllCompleted = steps.length > 0 && sectionCompletedCount === steps.length;

  return (
    <section
      id={id}
      className="scroll-mt-24 mb-10 bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-xl transition-all hover:border-slate-700/80 group"
    >
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-800">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-xl shadow-lg shadow-blue-500/20">
            0{number}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 font-semibold border border-blue-500/20">
                Module 0{number}
              </span>
              {isAllCompleted && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  <Sparkles className="w-3 h-3" /> Completed
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {title}
            </h2>
          </div>
        </div>

        {/* Step Progress Pills */}
        <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800 text-xs font-mono">
          <span className="text-slate-400">Steps:</span>
          <span className="font-bold text-blue-400">
            {sectionCompletedCount}/{steps.length}
          </span>
        </div>
      </div>

      <p className="text-slate-300 text-sm leading-relaxed mb-6">{introText}</p>

      {/* Grid: Image on left/top, Steps on right/bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Screenshot Image Container */}
        <div className="lg:col-span-5 relative group/img">
          <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl transition-transform duration-300 group-hover/img:scale-[1.01]">
            <img
              src={currentImg}
              alt={imageAlt}
              onError={() => {
                if (fallbackImageSrc && currentImg !== fallbackImageSrc) {
                  setCurrentImg(fallbackImageSrc);
                }
              }}
              className="w-full h-auto object-cover max-h-80 cursor-pointer"
              onClick={() => setIsImageZoomed(true)}
            />
            <button
              onClick={() => setIsImageZoomed(true)}
              className="absolute top-3 right-3 p-2 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 hover:text-white hover:bg-blue-600 transition-all opacity-0 group-hover/img:opacity-100"
              title="Zoom photo"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
            <div className="p-2.5 bg-slate-950/90 text-center border-t border-slate-800">
              <span className="text-[11px] font-mono text-slate-400">
                {imageAlt}
              </span>
            </div>
          </div>
        </div>

        {/* Steps List */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Step-by-Step Instructions
          </h3>
          <ul className="space-y-3">
            {steps.map((step, idx) => {
              const isChecked = !!completedSteps[step.id];

              return (
                <li
                  key={step.id}
                  onClick={() => toggleStep(step.id)}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isChecked
                      ? "bg-emerald-950/20 border-emerald-800/40 text-slate-200"
                      : "bg-slate-950/50 border-slate-800/80 text-slate-200 hover:border-slate-700 hover:bg-slate-900/60"
                  }`}
                >
                  <button
                    type="button"
                    className="mt-0.5 text-slate-400 hover:text-blue-400 transition-colors"
                  >
                    {isChecked ? (
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-600" />
                    )}
                  </button>
                  <div className="flex-1 text-xs leading-relaxed font-sans">
                    {step.text}
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Warning / Tips Callout Cards */}
          {tips.map((tip, index) => {
            const isWarning = tip.type === "warning";

            return (
              <div
                key={index}
                className={`p-4 rounded-xl border flex items-start gap-3 mt-4 text-xs ${
                  isWarning
                    ? "bg-rose-950/30 border-rose-800/50 text-rose-200"
                    : "bg-amber-950/30 border-amber-800/50 text-amber-200"
                }`}
              >
                {isWarning ? (
                  <AlertTriangle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                ) : (
                  <Lightbulb className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="font-bold mb-1 text-white">{tip.title}</div>
                  <div className="text-slate-300 leading-relaxed">
                    {tip.content}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Image Modal Lightbox */}
      {isImageZoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setIsImageZoomed(false)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsImageZoomed(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={currentImg}
              alt={imageAlt}
              className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
            />
            <div className="p-3 text-center text-xs text-slate-400 font-mono">
              {imageAlt}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
