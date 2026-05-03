"use client";

import { Mic, SendHorizonal, Upload, ArrowLeft } from "lucide-react";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";
import { useAutoResizeTextarea } from "@/hooks/use-auto-resize-textarea";

export default function RuixenQueryBox({ onBack }: { onBack?: () => void }) {
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({
    minHeight: 56,
    maxHeight: 220,
  });

  const [inputValue, setInputValue] = useState("");
  const [replyState, setReplyState] = useState<"idle" | "thinking" | "answered">("idle");

  const targetText = "What is grandstoob?";

  const handleSend = () => {
    if (!inputValue.trim()) return;

    if (inputValue !== targetText) {
      setInputValue(targetText);
      adjustHeight();
      return;
    }

    setReplyState("thinking");
    setInputValue("");
    adjustHeight(true);

    setTimeout(() => {
      setReplyState("answered");
    }, 2000);
  };

  return (
    <div className="w-full px-4 py-10 relative">
      <div
        className="relative max-w-2xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl overflow-hidden"
        style={{
          backgroundImage: "url('https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev/ruixen_chat_gradient.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute top-4 left-4 z-10">
          <button 
            onClick={onBack}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <Textarea
          id="ai-textarea"
          ref={textareaRef}
          placeholder="Ask 'anything'..."
          className={cn(
            "w-full resize-none border-none bg-transparent",
            "text-base text-white placeholder:text-gray-200",
            "px-14 py-4 pr-24 rounded-2xl leading-[1.4]",
            "transition-all focus-visible:ring-0 focus-visible:ring-offset-0"
          )}
          value={inputValue}
          onChange={(e) => {
            setReplyState("idle");
            const newLength = e.target.value.length;
            setInputValue(targetText.substring(0, newLength));
            adjustHeight();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />

        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <div className="relative opacity-50 cursor-not-allowed" title="Voice input disabled">
            <button
              type="button"
              disabled
              className="p-2 rounded-full bg-white/20 text-white cursor-not-allowed pointer-events-none"
            >
              <Mic className="w-4 h-4" />
            </button>
            <div className="absolute inset-0 m-auto w-[22px] h-[2px] bg-red-500 -rotate-45 rounded-full" />
          </div>

          <div className="relative opacity-50 cursor-not-allowed" title="File upload disabled">
            <button
              type="button"
              disabled
              className="p-2 rounded-full bg-white/20 text-white cursor-not-allowed pointer-events-none"
            >
              <Upload className="w-4 h-4" />
            </button>
            <div className="absolute inset-0 m-auto w-[22px] h-[2px] bg-red-500 -rotate-45 rounded-full" />
          </div>

          <button
            type="button"
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className={cn(
              "p-2 rounded-full transition-colors",
              inputValue.trim()
                ? "bg-white text-black hover:bg-gray-100"
                : "bg-white/10 text-white/50 cursor-not-allowed"
            )}
          >
            <SendHorizonal className="w-4 h-4" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {replyState !== "idle" && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex justify-center mt-6"
          >
            <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-xl border border-white/30 text-white font-medium shadow-lg min-w-[200px] text-center flex items-center justify-center h-[52px]">
              <AnimatePresence mode="wait">
                {replyState === "thinking" ? (
                  <motion.div
                    key="thinking"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="flex items-center gap-1 text-white/80"
                  >
                    <span>Thinking</span>
                    <span className="flex gap-0.5 ml-1">
                      <motion.span animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}>.</motion.span>
                      <motion.span animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}>.</motion.span>
                      <motion.span animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}>.</motion.span>
                    </span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="answered"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="italic text-white"
                  >
                    Wait and you'll see.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-80 z-20 mt-4">
        <img 
          src="/gemini_icon-logo_brandlogos.jpg" 
          alt="Gemini Logo" 
          className="w-5 h-5 rounded-md object-cover"
        />
        <span className="text-white text-sm font-medium">Powered by Gemini</span>
      </div>
    </div>
  );
}
