"use client";

import Image from "next/image";
import { SparklesText } from "./sparkles-text";

export function FloatingInstagramButton() {
  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[100] cursor-pointer group">
      <a
        href="https://instagram.com/val3ntinth"
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center p-2.5 md:p-3 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-black/60"
        style={{ animation: "float 6s ease-in-out infinite" }}
      >
        <SparklesText
          text=""
          sparklesCount={12}
          colors={{ first: "#000000", second: "#888888" }}
          className="text-base font-normal flex items-center justify-center"
        >
          {/* Container for the uploaded JPG image */}
          <div className="relative w-10 h-10 rounded-[10px] overflow-hidden opacity-90 group-hover:opacity-100 transition-opacity duration-300">
            <Image
              src="/instagram-logo.jpg"
              alt="Instagram ASCII Logo"
              fill
              className="object-cover"
            />
          </div>
        </SparklesText>
      </a>

      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
          100% {
            transform: translateY(0px);
          }
        }
      `}</style>
    </div>
  );
}
