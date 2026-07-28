"use client";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown, CheckCircle2 } from "lucide-react";

export interface Category {
  id: string | number;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  models: string[];
  selectedModel?: string;
  onSelectModel?: (model: string) => void;
  featured?: boolean;
}

export interface CategoryListProps {
  title: string;
  subtitle?: string;
  categories: Category[];
  headerIcon?: React.ReactNode;
  className?: string;
}

export const CategoryList = ({
  title,
  subtitle,
  categories,
  headerIcon,
  className,
}: CategoryListProps) => {
  const [hoveredItem, setHoveredItem] = useState<string | number | null>(null);
  const [expandedItem, setExpandedItem] = useState<string | number | null>(null);

  const toggleExpand = (id: string | number) => {
    setExpandedItem((prev) => (prev === id ? null : id));
  };

  return (
    <div className={cn("w-full bg-background text-foreground p-4 sm:p-8 overflow-y-auto", className)}>
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10 md:mb-14">
          {headerIcon && (
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 mb-4 text-white shadow-lg shadow-blue-500/20">
              {headerIcon}
            </div>
          )}
          <h1 className="text-4xl md:text-5xl font-bold mb-2 tracking-tight text-neutral-900 dark:text-neutral-100">
            {title}
          </h1>
          {subtitle && (
            <h2 className="text-4xl md:text-5xl font-bold text-blue-600 dark:text-blue-400">
              {subtitle}
            </h2>
          )}
        </div>

        {/* Huge Yellow Sticky Note with Masking Tape */}
        <div className="relative max-w-2xl sm:max-w-3xl mx-auto my-10 z-30 transform -rotate-1 hover:rotate-0 transition-transform duration-300">
          {/* Top Left Masking Tape */}
          <div className="absolute -top-6 left-12 w-36 h-10 bg-white/45 border border-white/70 shadow-md backdrop-blur-xs transform -rotate-12 z-20 pointer-events-none" />
          
          {/* Top Right Masking Tape */}
          <div className="absolute -top-6 right-12 w-36 h-10 bg-white/45 border border-white/70 shadow-md backdrop-blur-xs transform rotate-12 z-20 pointer-events-none" />

          {/* Yellow Post-it Note Body */}
          <div className="bg-[#fef08a] dark:bg-[#fde047] text-slate-900 p-10 sm:p-14 rounded-sm shadow-[0_30px_60px_-15px_rgba(0,0,0,0.45)] border-b-[10px] border-r-[10px] border-yellow-400/90 flex items-center justify-center">
            <div className="text-center font-mono font-black text-4xl sm:text-6xl uppercase tracking-widest text-slate-950">
              🚧 WORK IN PROGRESS 🚧
            </div>
          </div>
        </div>

        {/* Categories List */}
        <div className="space-y-4">
          {categories.map((category) => {
            const isExpanded = expandedItem === category.id;
            const isHovered = hoveredItem === category.id;

            return (
              <div
                key={category.id}
                className="relative group rounded-2xl overflow-hidden"
                onMouseEnter={() => setHoveredItem(category.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                {/* Main Accordion Card Header */}
                <div
                  onClick={() => toggleExpand(category.id)}
                  className={cn(
                    "relative overflow-hidden border bg-card transition-all duration-300 ease-in-out cursor-pointer rounded-2xl",
                    isExpanded
                      ? "border-blue-500 shadow-xl bg-blue-500/5 dark:bg-blue-950/20"
                      : isHovered
                      ? "border-blue-400/80 shadow-md bg-neutral-50 dark:bg-neutral-800/80"
                      : "border-border"
                  )}
                >
                  {/* Corner brackets that appear on hover/expand */}
                  {(isHovered || isExpanded) && (
                    <>
                      <div className="absolute top-3 left-3 w-6 h-6 pointer-events-none">
                        <div className="absolute top-0 left-0 w-4 h-0.5 bg-blue-500" />
                        <div className="absolute top-0 left-0 w-0.5 h-4 bg-blue-500" />
                      </div>
                      <div className="absolute bottom-3 right-3 w-6 h-6 pointer-events-none">
                        <div className="absolute bottom-0 right-0 w-4 h-0.5 bg-blue-500" />
                        <div className="absolute bottom-0 right-0 w-0.5 h-4 bg-blue-500" />
                      </div>
                    </>
                  )}

                  {/* Content */}
                  <div className="flex items-center justify-between min-h-[96px] px-6 md:px-8 py-4">
                    <div className="flex-1 pr-4">
                      <h3
                        className={cn(
                          "font-bold transition-colors duration-300",
                          category.featured ? "text-2xl md:text-3xl" : "text-xl md:text-2xl",
                          isExpanded || isHovered ? "text-blue-600 dark:text-blue-400" : "text-foreground"
                        )}
                      >
                        {category.title}
                      </h3>

                      {/* Display Green text showing selected calculator when collapsed */}
                      {category.selectedModel ? (
                        <div className="mt-1.5 flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold text-sm md:text-base animate-in fade-in">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                          <span>Selected: {category.selectedModel}</span>
                        </div>
                      ) : (
                        category.subtitle && (
                          <p
                            className={cn(
                              "mt-1 transition-colors duration-300 text-sm md:text-base",
                              isHovered ? "text-foreground/90" : "text-muted-foreground"
                            )}
                          >
                            {category.subtitle}
                          </p>
                        )
                      )}
                    </div>

                    {/* Expand Arrow Icon */}
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "p-2 rounded-full transition-transform duration-300 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300",
                          isExpanded && "rotate-180 bg-blue-500 text-white dark:bg-blue-600"
                        )}
                      >
                        <ChevronDown className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expanded Models List Dropdown */}
                {isExpanded && (
                  <div className="bg-slate-900/90 dark:bg-neutral-900 border-x border-b border-blue-500/50 rounded-b-2xl p-4 sm:p-6 space-y-2 animate-in slide-in-from-top-4 duration-300 shadow-inner">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 px-2">
                      Click a model to select:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {category.models.map((modelName) => {
                        const isSelected = category.selectedModel === modelName;

                        return (
                          <button
                            key={modelName}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (category.onSelectModel) {
                                category.onSelectModel(modelName);
                              }
                              setExpandedItem(null); // Collapse back up after selection
                            }}
                            className={cn(
                              "flex items-center justify-between p-3.5 rounded-xl border text-left font-medium text-sm transition-all duration-200 cursor-pointer",
                              isSelected
                                ? "bg-emerald-500/15 border-emerald-500 text-emerald-400 font-bold shadow-md shadow-emerald-500/10"
                                : "bg-neutral-950/60 border-neutral-800 text-slate-200 hover:border-blue-500/80 hover:bg-neutral-800/80 hover:text-white"
                            )}
                          >
                            <span>{modelName}</span>
                            {isSelected && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
