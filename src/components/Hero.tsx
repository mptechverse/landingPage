"use client";

import { useEffect, useState } from "react";

const words = ["valor", "experiência", "autoridade", "visibilidade"];

export default function HeroTypewriter() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  /* =========================
     MOUSE SPOTLIGHT
  ========================= */
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  /* =========================
     TYPEWRITER
  ========================= */
  useEffect(() => {
    const currentWord = words[wordIndex];
    const speed = isDeleting ? 80 : 180;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1));

        if (text === currentWord) {
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        setText(currentWord.substring(0, text.length - 1));

        if (text === "") {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex]);

  return (
    <div className="h-screen relative flex flex-col items-center justify-center overflow-hidden text-white">

      {/* =========================
          BACKGROUND GRADIENT
      ========================= */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-black via-[#050505] to-black" />

      {/* =========================
          SPOTLIGHT CURSOR
      ========================= */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 transition-all duration-75"
        style={{
          background: `radial-gradient(
            600px circle at ${mouse.x}px ${mouse.y}px,
            rgba(59,130,246,0.15),
            transparent 40%
          )`,
        }}
      />

      {/* =========================
          NOISE (opcional premium)
      ========================= */}
      <div className="absolute inset-0 -z-10 opacity-20 bg-[url('/noise.png')]" />

      {/* =========================
          HERO CONTENT
      ========================= */}
      <div className="text-center px-6">

        {/* TITLE */}
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-tight drop-shadow-[0_0_25px_rgba(255,255,255,0.15)]">
          Criamos{" "}

          <span className="relative text-white drop-shadow-[0_0_25px_rgba(59,130,246,0.25)]">
            {text}

            <span className="ml-1 inline-block w-[2px] h-[1em] bg-blue-700 animate-[pulse_1.2s_ease-in-out_infinite]" />
          </span>

          {" "}digital
        </h1>

        {/* SUBHEADLINE */}
        <p className="mt-6 text-white/60 text-base md:text-lg max-w-xl mx-auto">
          Desenvolvemos sites, sistemas e experiências digitais sob medida, que aumentam presença, autoridade e resultados reais.
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-col md:flex-row gap-4 justify-center">
          
          <a
            href="#contact"
            className="
                relative overflow-hidden px-6 py-3 rounded-full font-medium
                bg-white text-black
                transition-all duration-300
                hover:scale-105
                group
            "
            >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                Falar Conosco
            </span>

            {/* fundo animado */}
            <span
                className="
                absolute inset-0 bg-blue-700
                scale-x-0 origin-left
                transition-transform duration-300
                group-hover:scale-x-100
                "
            />
            </a>

            <a
                href="#portfolio"
                className="
                    relative overflow-hidden px-6 py-3 rounded-full
                    border border-white/20
                    transition-all duration-300
                    group
                "
                >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                    Ver Projetos
                </span>

                {/* fundo animado */}
                <span
                    className="
                    absolute inset-0 bg-blue-700
                    scale-x-0 origin-left
                    transition-transform duration-300
                    group-hover:scale-x-100
                    "
                />
                </a>
        </div>

      </div>

      {/* =========================
          SCROLL INDICATOR
      ========================= */}
      <div className="absolute bottom-8 text-white/40 text-sm animate-bounce">
        ↓ role para descer
      </div>
    </div>
  );
}