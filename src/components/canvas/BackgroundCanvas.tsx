"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TOTAL_FRAMES = 151; // frame-0000.webp to frame-0150.webp
const TOTAL_CYCLES = 0.75; // Slower, elegant rotation across full page scroll

export default function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isMounted = true;
    let animationFrameId: number;
    const images: HTMLImageElement[] = [];
    let currentRenderedFrame = -1;
    let canvasResized = false;

    // Format frame file name: frame-0000.webp to frame-0150.webp
    const getFramePath = (index: number) => {
      const paddedIndex = String(index).padStart(4, "0");
      return `/frames/frame-${paddedIndex}.webp`;
    };

    // Render specified frame to canvas with smart dezoom / contain scale
    const renderFrame = (index: number) => {
      const img = images[index];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;

      // Fit the entire car within the canvas with comfortable margins
      const isMobile = window.innerWidth < 768;

      // Base containment scale
      const fitScale = Math.min(
        canvasWidth / img.naturalWidth,
        canvasHeight / img.naturalHeight
      );

      // Zoom factor: fits whole car horizontally on mobile (no clipping), dezoomed & centered on desktop
      const zoomMultiplier = isMobile ? 1.05 : 0.80;

      const drawWidth = img.naturalWidth * fitScale * zoomMultiplier;
      const drawHeight = img.naturalHeight * fitScale * zoomMultiplier;
      const drawX = (canvasWidth - drawWidth) / 2;
      const drawY = (canvasHeight - drawHeight) / 2;

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
      currentRenderedFrame = index;
      canvasResized = false;
    };

    // Resize canvas with device pixel ratio
    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      canvasResized = true;
      if (currentRenderedFrame >= 0) {
        renderFrame(currentRenderedFrame);
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });
    handleResize();

    // 1. Immediately load frame 0 for instant initial display
    const firstImg = new Image();
    firstImg.src = getFramePath(0);
    firstImg.onload = () => {
      if (!isMounted) return;
      images[0] = firstImg;
      renderFrame(0);
    };
    images[0] = firstImg;

    // 2. Preload all remaining frames asynchronously
    for (let i = 1; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      images[i] = img;
    }

    // 3. Smooth LERP interpolation variables
    let targetProgress = 0;
    let currentProgress = 0;
    const LERP_FACTOR = 0.05; // Ultra-smooth cushioning between scroll and frame rendering

    // 4. RequestAnimationFrame loop for ultra-fluid, continuous frame transitions
    const renderLoop = () => {
      if (!isMounted) return;

      // Smooth interpolation toward target progress
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) > 0.00003) {
        currentProgress += diff * LERP_FACTOR;
      } else {
        currentProgress = targetProgress;
      }

      // Calculate ping-pong angle with reduced rotation rate
      const wave = (currentProgress * TOTAL_CYCLES) % 2;
      const normalized = wave <= 1 ? wave : 2 - wave;
      const targetFrame = Math.max(
        0,
        Math.min(TOTAL_FRAMES - 1, Math.round(normalized * (TOTAL_FRAMES - 1)))
      );

      if (targetFrame !== currentRenderedFrame || canvasResized) {
        renderFrame(targetFrame);
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    animationFrameId = requestAnimationFrame(renderLoop);

    // 5. GSAP ScrollTrigger updating target scroll progress
    const st = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        targetProgress = self.progress;
      },
    });

    return () => {
      isMounted = false;
      cancelAnimationFrame(animationFrameId);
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
      {/* Cinematic gradient overlays for contrast and text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#060709]/90 via-transparent to-[#060709]/70" />
      <div className="absolute inset-0 bg-radial from-transparent via-[#060709]/40 to-[#060709]/80" />
    </div>
  );
}
