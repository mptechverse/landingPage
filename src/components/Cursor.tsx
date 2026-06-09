"use client";

import { useEffect } from "react";

export default function OrbCursor() {
  useEffect(() => {
    const orb = document.createElement("div");

    orb.style.position = "fixed";
    orb.style.top = "0";
    orb.style.left = "0";
    orb.style.width = "40px";
    orb.style.height = "40px";
    orb.style.border = "2px solid rgba(59,130,246,0.8)";
    orb.style.borderRadius = "9999px";
    orb.style.pointerEvents = "none";
    orb.style.zIndex = "9999";
    orb.style.transform = "translate(-50%, -50%)";
    orb.style.transition = "transform 0.08s linear";

    // glow
    orb.style.boxShadow = "0 0 20px rgba(59,130,246,0.4)";

    document.body.appendChild(orb);

    let mouseX = 0;
    let mouseY = 0;

    let orbX = 0;
    let orbY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      // easing (efeito atraso suave)
      orbX += (mouseX - orbX) * 0.12;
      orbY += (mouseY - orbY) * 0.12;

      orb.style.transform = `translate(${orbX}px, ${orbY}px) translate(-50%, -50%)`;

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      orb.remove();
    };
  }, []);

  return null;
}