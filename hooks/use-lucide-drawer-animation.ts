"use client";

import { animate, svg } from "animejs";
import { useEffect, useRef } from "react";

export function useLucideDrawerAnimation(trigger?: any) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (root.current) {
      const svgElements = root.current.querySelectorAll("svg path, svg circle, svg polyline, svg ellipse");
      svgElements.forEach((element) => element.classList.add("line"));
      animate(svg.createDrawable(".line"), {
        draw: ["0 0.05", "0.05 1"],
        ease: "inOutQuad",
        duration: 1000,
        loop: true,
        alternate: true,
        playbackrate: 1,
      });
    }
  }, [trigger]);

  return root;
}
