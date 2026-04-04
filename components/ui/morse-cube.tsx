"use client"

import { useEffect, useRef, useState } from "react"

// Morse code for: EVERYTHING WILL WORK OUT YOU GOT THIS VALENTIN, GRANDSTOOB WILL REIGN
const MORSE_SEQUENCE = ". ...- . .-. -.-- - .... .. -. --. / .-- .. .-.. .-.. / .-- --- .-. -.- / --- ..- - / -.-- --- ..- / --. --- - / - .... .. ... / ...- .- .-.. . -. - .. -. / --. .-. .- -. -.. ... - --- --- -... / .-- .. .-.. .-.. / .-. . .. --. -."

// Timing in ms
const DOT = 120
const DASH = DOT * 3
const SYMBOL_GAP = DOT       // gap between symbols in a letter
const LETTER_GAP = DOT * 3   // gap between letters
const WORD_GAP = DOT * 7     // gap for /

function parseMorse(sequence: string): Array<{ on: boolean; duration: number }> {
  const frames: Array<{ on: boolean; duration: number }> = []

  const letters = sequence.split(" ")
  letters.forEach((letter, li) => {
    if (letter === "/") {
      frames.push({ on: false, duration: WORD_GAP })
      return
    }

    letter.split("").forEach((symbol, si) => {
      frames.push({ on: true, duration: symbol === "." ? DOT : DASH })
      if (si < letter.length - 1) {
        frames.push({ on: false, duration: SYMBOL_GAP })
      }
    })

    if (li < letters.length - 1 && letters[li + 1] !== "/") {
      frames.push({ on: false, duration: LETTER_GAP })
    }
  })

  return frames
}

export function MorseCube() {
  const [lit, setLit] = useState(false)
  const framesRef = useRef(parseMorse(MORSE_SEQUENCE))
  const indexRef = useRef(0)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const frames = framesRef.current

    const step = () => {
      const frame = frames[indexRef.current]
      setLit(frame.on)
      indexRef.current = (indexRef.current + 1) % frames.length
      timeoutRef.current = setTimeout(step, frame.duration)
    }

    // small initial delay before starting
    timeoutRef.current = setTimeout(step, 800)

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  return (
    <div
      style={{
        width: 24,
        height: 24,
        position: "relative",
        flexShrink: 0,
      }}
    >
      {/* Base cube */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: lit ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.06)",
          transform: lit ? "scale(1.9)" : "scale(0.7)",
          transition: lit
            ? "background 0.04s ease, box-shadow 0.06s ease, transform 1.8s cubic-bezier(0.34, 1.56, 0.64, 1)"
            : "background 0.15s ease, box-shadow 0.15s ease, transform 0.6s cubic-bezier(0.4, 0, 0.6, 1)",
          boxShadow: lit
            ? "0 0 16px 6px rgba(255,255,255,0.6), 0 0 48px 16px rgba(255,255,255,0.2)"
            : "0 0 4px 1px rgba(255,255,255,0.05)",
        }}
      />
    </div>
  )
}
