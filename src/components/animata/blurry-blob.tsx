"use client";

import { useEffect, useRef } from "react";

import "./blurry-blob.css";

// Adapted from Animata's Blurry Blob (https://animata.design/docs/background/blurry-blob)
// Styled as a calm Apple/Stripe-inspired aurora behind frosted glass with subtle anti-banding
// grain and a whisper-soft lagging cursor orb that idles at zero CPU once settled.

export function BlurryBlob() {
  const stageRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const orb = orbRef.current;
    if (!stage || !orb) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let initialized = false;
    let raf = 0;

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * 0.08;
      currentY += dy * 0.08;
      orb.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

      if (Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = stage.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;

      if (!initialized) {
        currentX = targetX;
        currentY = targetY;
        orb.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
        orb.style.opacity = "1";
        initialized = true;
      } else {
        orb.style.opacity = "1";
      }

      if (!raf) {
        raf = requestAnimationFrame(tick);
      }
    };

    const onLeave = () => {
      orb.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <div className="bb-root" aria-hidden="true">
      <div ref={stageRef} className="bb-stage">
        <div className="bb-blob bb-blob-1" />
        <div className="bb-blob bb-blob-2" />
        <div className="bb-blob bb-blob-3" />
        <div className="bb-blob bb-blob-4" />
        <div ref={orbRef} className="bb-cursor" />
      </div>
      <div className="bb-noise" />
      <div className="bb-vignette" />
    </div>
  );
}
