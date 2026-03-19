"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Preloader() {
  const overlayRef = useRef(null);
  const animLogoRef = useRef(null);

  useEffect(() => {
    // Hide the real navbar logo initially
    const realLogo = document.getElementById("navbar-logo");
    if (realLogo) realLogo.style.opacity = "0";

    // Hide hero content initially
    gsap.set(".hero-content", { opacity: 0, y: 40 });

    const tl = gsap.timeline();

    tl.to(animLogoRef.current, { delay: 1, duration: 0 }) // 1s pause
      .add(() => {
        // Dynamically calculate landing coordinates at runtime
        const target = document.getElementById("navbar-logo");
        const from = animLogoRef.current.getBoundingClientRect();
        const to = target.getBoundingClientRect();

        const scaleX = to.width / from.width;
        const scaleY = to.height / from.height;
        const scale = Math.min(scaleX, scaleY);

        const dx =
          to.left + to.width / 2 - (from.left + from.width / 2);
        const dy =
          to.top + to.height / 2 - (from.top + from.height / 2);

        gsap.to(animLogoRef.current, {
          duration: 1.5,
          x: dx,
          y: dy,
          scale: scale,
          rotation: 360,
          ease: "expo.out",
          onComplete: () => {
            // Seamless handoff — swap at exact same millisecond
            if (realLogo) realLogo.style.opacity = "1";
            gsap.set(animLogoRef.current, { opacity: 0 });
          },
        });
      })
      .to(overlayRef.current, {
        opacity: 0,
        duration: 0.5,
        delay: 1.2,
        pointerEvents: "none",
      })
      .to(
        ".hero-content",
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
        },
        "-=0.3"
      );
  }, []);

  return (
    <div
      ref={overlayRef}
      style={{
        position: "fixed",
        inset: 0,
        background: "#0D0F14",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <img
        ref={animLogoRef}
        src="/logo.png"
        alt="Numero Uno"
        style={{
          width: "clamp(280px, 40vw, 600px)",
          height: "auto",
          transformOrigin: "center center",
          imageRendering: "-webkit-optimize-contrast",
          willChange: "transform",
          backfaceVisibility: "hidden",
          WebkitFontSmoothing: "antialiased",
        }}
      />
    </div>
  );
}
