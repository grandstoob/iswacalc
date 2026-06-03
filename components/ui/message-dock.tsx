"use client";

import { cn } from "@/lib/utils";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

export interface Character {
  id?: string | number;
  emoji: string;
  name: string;
  online: boolean;
  backgroundColor?: string;
  gradientFrom?: string;
  gradientTo?: string;
  gradientColors?: string;
  avatar?: string;
}

const defaultCharacters: Character[] = [
  { emoji: "✨", name: "Sparkle", online: false },
  {
    emoji: "🧙‍♂️",
    name: "Wizard",
    online: true,
    backgroundColor: "bg-green-300",
    gradientColors: "#86efac, #dcfce7",
  },
  {
    emoji: "🐵",
    name: "Monkey",
    online: true,
    backgroundColor: "bg-yellow-300",
    gradientColors: "#fde047, #fefce8",
  },
  {
    emoji: "🤖",
    name: "Robot",
    online: false,
    backgroundColor: "bg-red-300",
    gradientColors: "#fca5a5, #fef2f2",
  },
];

const getGradientColors = (character: Character) => {
  return character.gradientColors || "#86efac, #dcfce7";
};

export function MessageDock({
  characters = defaultCharacters,
  className,
  expandedWidth = 448,
}: { characters?: Character[], className?: string, expandedWidth?: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const isHub = pathname?.startsWith("/hub");
  const prefix = isHub ? "/hub" : "";

  const shouldReduceMotion = useReducedMotion();
  const [expandedCharacter, setExpandedCharacter] = useState<number | null>(null);
  const [messageInput, setMessageInput] = useState("");
  const dockRef = useRef<HTMLDivElement>(null);
  const [collapsedWidth, setCollapsedWidth] = useState<number>(266);
  const [hasInitialized, setHasInitialized] = useState(false);
  const [showWIP, setShowWIP] = useState(false);

  useEffect(() => {
    if (dockRef.current && !hasInitialized) {
      const width = dockRef.current.offsetWidth;
      if (width > 0) {
        setCollapsedWidth(width);
        setHasInitialized(true);
      }
    }
  }, [hasInitialized]);

  useEffect(() => {
    if (showWIP) {
      const t = setTimeout(() => setShowWIP(false), 3000);
      return () => clearTimeout(t);
    }
  }, [showWIP]);

  const containerVariants: any = {
    hidden: { opacity: 0, y: 100, scale: 0.8 },
    visible: {
      opacity: 1, y: 0, scale: 1,
      transition: { type: "spring", stiffness: 300, damping: 30, mass: 0.8, staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const handleCharacterClick = (index: number) => {
    const character = characters[index];
    if (character.name === "Wizard") {
      router.push(`${prefix}/secret`);
      return;
    }
    if (character.name === "Monkey") {
      setShowWIP(true);
      return;
    }

    if (expandedCharacter === index) {
      setExpandedCharacter(null);
      setMessageInput("");
    } else {
      setExpandedCharacter(index);
    }
  };

  const isExpanded = expandedCharacter !== null;
  const selectedCharacter = expandedCharacter !== null ? characters[expandedCharacter] : null;

  return (
    <div className={cn("hidden md:block fixed bottom-6 left-1/2 -translate-x-1/2 z-[150] scale-[0.85] origin-bottom", className)}>
      <motion.div
        ref={dockRef}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <AnimatePresence>
          {showWIP && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white text-black text-sm font-bold px-4 py-2 rounded-full shadow-2xl z-[200] flex items-center justify-center whitespace-nowrap"
            >
              work in progress
              <svg
                className="absolute top-[80%] left-1/2 -translate-x-1/2 text-white"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2 C12 12 16 16 22 18"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="rounded-full px-4 py-2 shadow-2xl border border-gray-200/50"
          animate={{
            width: isExpanded ? expandedWidth : collapsedWidth,
            background: isExpanded && selectedCharacter
              ? `linear-gradient(to right, ${getGradientColors(selectedCharacter)})`
              : "#ffffff",
          }}
          transition={{ type: "spring", stiffness: isExpanded ? 300 : 500, damping: isExpanded ? 30 : 35, mass: isExpanded ? 0.8 : 0.6 }}
        >
          <div className="flex items-center gap-2 relative">
            <motion.div
              className="flex items-center justify-center"
              animate={{ opacity: isExpanded ? 0 : 1, x: isExpanded ? -20 : 0, scale: isExpanded ? 0.8 : 1 }}
            >
              <motion.button
                className="w-12 h-12 flex items-center justify-center cursor-pointer"
                onClick={() => router.push(prefix || "/")}
                whileHover={!isExpanded ? { scale: 1.05, y: -4 } : undefined}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl">✨</span>
              </motion.button>
            </motion.div>

            <motion.div
              className="w-px h-6 bg-gray-300 mr-2 -ml-2"
              animate={{ opacity: isExpanded ? 0 : 1, scaleY: isExpanded ? 0 : 1 }}
            />

            {characters.slice(1, -1).map((character, index) => {
              const actualIndex = index + 1;
              const isSelected = expandedCharacter === actualIndex;

              return (
                <motion.div
                  key={character.name}
                  className={cn("relative", isSelected && isExpanded && "absolute left-1 top-1 z-20")}
                  style={{ width: isSelected && isExpanded ? 0 : "auto", overflow: "visible" }}
                  animate={{ opacity: isExpanded && !isSelected ? 0 : 1, y: isExpanded && !isSelected ? 60 : 0, scale: isExpanded && !isSelected ? 0.8 : 1 }}
                >
                  <motion.button
                    className={cn("relative w-10 h-10 rounded-full flex items-center justify-center text-xl cursor-pointer", isSelected && isExpanded ? "bg-white/90" : character.backgroundColor)}
                    onClick={() => handleCharacterClick(actualIndex)}
                    whileHover={!isExpanded ? { scale: 1.05, y: -4 } : { scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-2xl">{character.emoji}</span>
                    {character.online && (
                      <motion.div
                        className={cn(
                          "absolute bottom-0 right-0 w-3 h-3 border-2 border-white rounded-full",
                          character.name === "Monkey" ? "bg-gray-400" : "bg-green-500"
                        )}
                        initial={{ scale: 0 }}
                        animate={{ scale: isExpanded && !isSelected ? 0 : 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                  </motion.button>
                </motion.div>
              );
            })}

            <AnimatePresence>
              {isExpanded && (
                <motion.input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Message..."
                  className="w-[300px] absolute left-14 right-0 bg-transparent border-none outline-none text-sm font-medium z-50 text-gray-700 placeholder-gray-600"
                  autoFocus
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                />
              )}
            </AnimatePresence>

            <motion.div
              className="w-px h-6 bg-gray-300 ml-2 -mr-2"
              animate={{ opacity: isExpanded ? 0 : 1, scaleY: isExpanded ? 0 : 1 }}
            />

            <motion.div className={cn("flex items-center justify-center z-20", isExpanded && "absolute right-0")}>
              <AnimatePresence mode="wait">
                {!isExpanded ? (
                  <motion.button
                    key="menu"
                    className="w-12 h-12 flex items-center justify-center cursor-pointer"
                    onClick={() => setShowWIP(true)}
                    whileHover={{ scale: 1.05, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-600">
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <line x1="3" y1="12" x2="21" y2="12" />
                      <line x1="3" y1="18" x2="21" y2="18" />
                    </svg>
                  </motion.button>
                ) : (
                  <motion.button
                    key="send"
                    onClick={() => { setExpandedCharacter(null); setMessageInput(""); }}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white/90 cursor-pointer relative z-30"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-600">
                      <path d="m22 2-7 20-4-9-9-4z" />
                      <path d="M22 2 11 13" />
                    </svg>
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
