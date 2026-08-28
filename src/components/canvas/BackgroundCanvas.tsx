"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TOTAL_FRAMES = 151; // frame-0000.webp to frame-0150.webp
const TOTAL_CYCLES = 4; // Ping-pong cycles across the entire page scroll

export default function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isMounted = true;
    const images: HTMLImageElement[] = [];
    let currentRenderedFrame = -1;

    // Format frame file name: frame-0000.webp to frame-0150.webp
    const getFramePath = (index: number) => {
      const paddedIndex = String(index).padStart(4, "0");
      return `/frames/frame-${paddedIndex}.webp`;
    };

    // Render current frame to canvas
    const renderFrame = (index: number) => {
      if (index === currentRenderedFrame && !canvasResized) return;
      const img = images[index];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;

      // Draw image to cover canvas while maintaining aspect ratio
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = canvasWidth / canvasHeight;

      let drawWidth, drawHeight, drawX, drawY;

      if (canvasRatio > imgRatio) {
        drawWidth = canvasWidth;
        drawHeight = canvasWidth / imgRatio;
        drawX = 0;
        drawY = (canvasHeight - drawHeight) / 2;
      } else {
        drawHeight = canvasHeight;
        drawWidth = canvasHeight * imgRatio;
        drawX = (canvasWidth - drawWidth) / 2;
        drawY = 0;
      }

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
      currentRenderedFrame = index;
      canvasResized = false;
    };

    let canvasResized = false;
    // Resize canvas with high DPI support
    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvasResized = true;
      if (currentRenderedFrame >= 0) {
        renderFrame(currentRenderedFrame);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    // 1. Load the first frame (0) immediately for instant background display
    const firstImg = new Image();
    firstImg.src = getFramePath(0);
    firstImg.onload = () => {
      if (!isMounted) return;
      images[0] = firstImg;
      renderFrame(0);
    };

    // 2. Preload remaining frames asynchronously
    images[0] = firstImg;
    for (let i = 1; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        if (!isMounted) return;
      };
      images[i] = img;
    }

    // 3. Set up GSAP ScrollTrigger to rotate the car forward and backward (ping-pong) as user scrolls across the full page
    const st = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate: (self) => {
        // Continuous triangle wave ping-pong rotation
        const wave = (self.progress * TOTAL_CYCLES) % 2;
        const normalized = wave <= 1 ? wave : 2 - wave;
        const targetFrame = Math.max(
          0,
          Math.min(TOTAL_FRAMES - 1, Math.round(normalized * (TOTAL_FRAMES - 1)))
        );

        renderFrame(targetFrame);
      },
    });

    return () => {
      isMounted = false;
      window.removeEventListener("resize", handleResize);
      st.kill();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#060709]">
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover opacity-60 filter contrast-125 brightness-90"
      />
      {/* Cinematic gradient overlays for contrast and readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#060709]/90 via-transparent to-[#060709]/70" />
      <div className="absolute inset-0 bg-radial from-transparent via-[#060709]/40 to-[#060709]/80" />
    </div>
  );
}
