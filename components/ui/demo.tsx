"use client";
import React, { useState, useEffect } from "react";
import { Sidebar, SidebarBody, SidebarLink, useSidebar } from "@/components/ui/sidebar";
import { LayoutDashboard, UserCog, Settings, LogOut, Calculator, SlidersHorizontal, ChevronDown, Lock, KeyRound, X, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";
import { LiquidMetalInput } from "@/components/ui/liquid-metal-input";
import { QuickCalculatorModal } from "@/components/ui/quick-calculator-modal";

export function SidebarDemo() {
  const links = [
    {
      label: "Dashboard",
      href: "#",
      icon: (
        <LayoutDashboard className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />
      ),
    },
    {
      label: "Select your calculator",
      href: "#",
      icon: (
        <SlidersHorizontal className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />
      ),
    },
    {
      label: "IB MYP GDC Manual",
      href: "#",
      icon: (
        <span className="h-5 w-5 rounded flex items-center justify-center font-mono font-extrabold text-[9px] bg-neutral-200 dark:bg-neutral-700 text-neutral-800 dark:text-neutral-200 flex-shrink-0">
          MYP
        </span>
      ),
    },
    {
      label: "DP GDC Manual",
      href: "#",
      icon: (
        <span className="h-5 w-5 rounded flex items-center justify-center font-mono font-extrabold text-[10px] bg-neutral-200 dark:bg-neutral-700 text-neutral-800 dark:text-neutral-200 flex-shrink-0">
          DP
        </span>
      ),
    },
  ];
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [showTutorial, setShowTutorial] = useState(true);

  const [isCalcModalOpen, setIsCalcModalOpen] = useState(false);

  // Server-side password protection state
  const [unlockedTabs, setUnlockedTabs] = useState<string[]>([]);
  const [pendingTab, setPendingTab] = useState<string | null>(null);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [passcodeError, setPasscodeError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const handleTabClick = (label: string) => {
    // Automatically close mobile sidebar on selection
    setOpen(false);

    const isProtected = label === "Select your calculator" || label === "DP GDC Manual";
    if (isProtected && !unlockedTabs.includes(label)) {
      setPendingTab(label);
      setPasscodeError("");
      setPasscodeInput("");
    } else {
      setActiveTab(label);
      if (label === "IB MYP GDC Manual" || label === "Year 8 GDC Manual") {
        setShowTutorial(false);
      }
    }
  };

  const handleVerifyPasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcodeInput.trim()) return;

    setIsVerifying(true);
    setPasscodeError("");

    try {
      const res = await fetch("/api/verify-passcode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode: passcodeInput }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        if (pendingTab) {
          setUnlockedTabs((prev) => [...prev, pendingTab]);
          setActiveTab(pendingTab);
          setPendingTab(null);
        }
      } else {
        setPasscodeError(data.message || "Incorrect passcode.");
      }
    } catch (err) {
      setPasscodeError("Network error. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  // Auto slide open sidebar on page load for tutorial animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={cn(
        "rounded-md flex flex-col md:flex-row bg-gray-100 dark:bg-neutral-800 w-full h-full flex-1 border border-neutral-200 dark:border-neutral-700 overflow-hidden relative"
      )}
    >
      <Sidebar open={open} setOpen={setOpen}>
        <SidebarBody className="justify-between gap-10">
          <div className="flex flex-col flex-1 justify-between">
            <Logo onOpenCalculator={() => setIsCalcModalOpen(true)} />
            <div className="my-auto flex flex-col gap-2">
              {links.map((link, idx) => {
                const isActive = activeTab === link.label;
                const isYear8 = link.label === "IB MYP GDC Manual" || link.label === "Year 8 GDC Manual";
                const isWIP = link.label === "DP GDC Manual" || link.label === "Select your calculator";
                const isLocked = isWIP && !unlockedTabs.includes(link.label);
                const isYear8Blinking = isYear8 && activeTab === "Dashboard";

                const customLink = {
                  ...link,
                  icon: isYear8 ? (
                    <span
                      className={cn(
                        "h-5 w-5 rounded flex items-center justify-center font-mono font-extrabold text-[9px] flex-shrink-0 transition-all duration-300 relative",
                        isYear8Blinking
                          ? "bg-blue-600 text-white animate-pulse ring-1 ring-inset ring-blue-300 shadow-md"
                          : "bg-neutral-200 dark:bg-neutral-700 text-neutral-800 dark:text-neutral-200"
                      )}
                    >
                      MYP
                    </span>
                  ) : link.icon,
                };

                return (
                  <div
                    key={idx}
                    onClick={() => handleTabClick(link.label)}
                    className="relative flex items-center cursor-pointer group"
                  >
                    {isActive && (
                      <ChevronDown className="absolute -top-1 left-[4px] w-3 h-3 text-blue-500 font-bold flex-shrink-0 animate-bounce pointer-events-none z-10" />
                    )}
                    <SidebarLink link={customLink} className={isActive ? "text-blue-500 font-semibold" : ""} />

                    {/* WIP Badge and Lock Icon for password protected sections */}
                    {isWIP && open && (
                      <div className="ml-auto flex items-center gap-1.5 flex-shrink-0">
                        <span className="text-[9px] font-extrabold uppercase text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/30">
                          WIP
                        </span>
                        {isLocked && (
                          <Lock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 flex-shrink-0" />
                        )}
                      </div>
                    )}

                    {/* Tutorial pointer right next to IB MYP GDC Manual in sidebar */}
                    {showTutorial && activeTab === "Dashboard" && isYear8 && (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="absolute left-full ml-3 z-50 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-xl border border-blue-400 whitespace-nowrap animate-pulse pointer-events-none"
                      >
                        <span>👈 Start Here</span>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="py-2">
            <a
              href="https://www.iswa.wa.edu.au/"
              target="_blank"
              rel="noopener noreferrer"
              title="International School of Western Australia"
              className="inline-block cursor-pointer"
            >
              <Image
                src="/avatar.png"
                className="h-8 w-8 flex-shrink-0 object-contain mix-blend-multiply dark:mix-blend-screen bg-transparent"
                width={50}
                height={50}
                alt="ISWA Logo"
                onError={(e) => {
                  // Fallback to Unsplash profile if /avatar.png doesn't exist yet
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80";
                }}
              />
            </a>
          </div>
        </SidebarBody>
      </Sidebar>

      <Dashboard activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Password Protection Floating Bubbles (No Outer Box/Card) */}
      <AnimatePresence>
        {pendingTab !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPendingTab(null)}
            className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-4 cursor-pointer"
          >
            <motion.form
              initial={{ scale: 0.9, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleVerifyPasscode}
              className="flex flex-col items-center gap-4 cursor-default"
            >
              {/* Floating Passcode Liquid Metal Input Bubble */}
              <LiquidMetalInput
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="Passcode..."
                disabled={isVerifying}
              />

              {/* Floating Liquid Metal Unlock Button */}
              <LiquidMetalButton
                label={isVerifying ? "Verifying via server..." : "Unlock Section"}
                viewMode="text"
                type="submit"
                disabled={isVerifying || !passcodeInput.trim()}
                onClick={(e) => {
                  if (e) e.preventDefault();
                  handleVerifyPasscode(e as any);
                }}
              />

              {passcodeError && (
                <p className="text-xs text-rose-400 font-semibold animate-in fade-in bg-slate-950/90 px-4 py-2 rounded-full border border-rose-500/40 shadow-xl">
                  ⚠️ {passcodeError}
                </p>
              )}
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Movable Quick Calculator Window */}
      <QuickCalculatorModal
        isOpen={isCalcModalOpen}
        onClose={() => setIsCalcModalOpen(false)}
      />
    </div>
  );
}

export const Logo = ({ onOpenCalculator }: { onOpenCalculator?: () => void }) => {
  const { open, animate } = useSidebar();
  return (
    <div className="font-normal flex items-center justify-start gap-2 py-1 relative z-20">
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onOpenCalculator?.();
        }}
        title="Click to open Quick GDC Calculator"
        className="p-1 rounded-xl hover:bg-neutral-200 dark:hover:bg-neutral-700/80 transition-colors cursor-pointer group flex-shrink-0"
      >
        <Calculator className="h-6 w-6 text-blue-500 group-hover:scale-110 transition-transform" />
      </button>
      <motion.span
        animate={{
          display: animate ? (open ? "inline-block" : "none") : "inline-block",
          opacity: animate ? (open ? 1 : 0) : 1,
        }}
        className="font-bold text-black dark:text-white text-base whitespace-pre inline-block !p-0 !m-0 pointer-events-none select-none"
      >
        GDC Manual
      </motion.span>
    </div>
  );
};

export const LogoIcon = () => {
  return (
    <Link
      href="#"
      className="font-normal flex items-center justify-start gap-2.5 py-1 relative z-20"
    >
      <Calculator className="h-7 w-7 text-neutral-800 dark:text-neutral-200 flex-shrink-0" />
    </Link>
  );
};

import FeatureSections from "@/components/ui/feature-sections";
import { CategoryList, Category } from "@/components/ui/category-list";
import { VoicePoweredOrb } from "@/components/ui/voice-powered-orb";

// Interactive Calculator Selector Component using CategoryList
const CalculatorSelectorView = () => {
  const [y8Selected, setY8Selected] = useState<string>("Casio fx-CG50 (Prizm)");
  const [dpSelected, setDpSelected] = useState<string>("");

  const categories: Category[] = [
    {
      id: "y8",
      title: "Year 8 Mathematics (MYP)",
      subtitle: "Select your Year 8 MYP GDC Model",
      selectedModel: y8Selected,
      onSelectModel: (model) => setY8Selected(model),
      featured: true,
      models: [
        "TI-84 Plus CE",
        "TI-Nspire CX II (Non-CAS)",
        "Casio fx-CG50 (Prizm)",
        "Casio fx-CG100",
        "Casio fx-9860GIII",
        "HP Prime",
        "NumWorks",
      ],
    },
    {
      id: "dp",
      title: "IB Diploma Programme (DP)",
      subtitle: "Select your IB DP (AA / AI) GDC Model",
      selectedModel: dpSelected,
      onSelectModel: (model) => setDpSelected(model),
      models: [
        "TI-84 Plus CE / CE-T",
        "TI-Nspire CX II / CX (Non-CAS)",
        "Casio fx-CG50 (Prizm) / Graph 90+E",
        "Casio fx-CG100",
        "Casio fx-9860GIII / fx-9750GIII",
        "NumWorks",
        "HP Prime",
      ],
    },
  ];

  return (
    <CategoryList
      title="Choose Your"
      subtitle="Calculator"
      headerIcon={<SlidersHorizontal className="w-8 h-8 text-white" />}
      categories={categories}
    />
  );
};

// Dashboard component rendering activeTab content with WebGL Orb & blinking tutorial text
const Dashboard = ({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}) => {
  return (
    <div className="flex flex-1 overflow-y-auto relative">
      <div className="p-2 md:p-6 rounded-tl-2xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 flex flex-col flex-1 w-full h-full overflow-y-auto justify-between">
        {activeTab === "IB MYP GDC Manual" || activeTab === "Year 8 GDC Manual" ? (
          <FeatureSections />
        ) : activeTab === "Dashboard" ? (
          <div className="flex flex-col items-center justify-center p-6 md:p-10 max-w-2xl mx-auto my-auto text-center">
            {/* Animated WebGL Orb in Site Border Blue (Protected: Non-downloadable & Non-copyable) */}
            <div
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              className="w-64 h-64 sm:w-80 sm:h-80 relative mb-2 flex items-center justify-center select-none pointer-events-none unselectable"
              style={{ WebkitUserSelect: "none", userSelect: "none" }}
            >
              <VoicePoweredOrb hue={0} className="w-full h-full pointer-events-none select-none" />
              {/* Invisible protection shield */}
              <div
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
                className="absolute inset-0 z-20 pointer-events-auto select-none"
              />
            </div>

            {/* Instruction Text */}
            <p className="text-slate-400 dark:text-slate-400 text-sm sm:text-base max-w-md mt-4 leading-relaxed">
              Click on <strong className="text-blue-500 font-bold">&quot;IB MYP GDC Manual&quot;</strong> in the sidebar on your left to explore calculator guides and interactive key diagrams.
            </p>
          </div>
        ) : activeTab === "Select your calculator" ? (
          <CalculatorSelectorView />
        ) : (
          <div className="p-10 text-center text-slate-400 font-medium my-auto">
            <h2 className="text-2xl font-bold text-slate-200 mb-2">DP GDC Manual (Diploma Programme)</h2>
            <p className="text-sm text-slate-500">Coming soon for IB DP Mathematics AA &amp; AI.</p>
          </div>
        )}

        {/* Pinned at the very bottom of the screen */}
        {activeTab === "Dashboard" && (
          <div className="mt-auto pt-6 pb-1 text-center text-xs font-semibold text-slate-400 dark:text-slate-500 tracking-wider flex items-center justify-center opacity-80 gap-2">
            <span>Content by CJ</span>
            <span>•</span>
            <span>Developed by VR</span>
          </div>
        )}
      </div>
    </div>
  );
};
