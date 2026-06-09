"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`
        fixed top-0 w-full z-50 text-white
        transition-all duration-300 ease-out
        ${scrolled ? "backdrop-blur-md bg-black/20 py-2" : "bg-transparent py-6"}
      `}
    >
      <div className="flex justify-between items-center px-20 transition-all duration-300">
        
        {/* LOGO */}
        <Image
          src="/img/logoMPbranco.png"
          alt="Logo"
          width={120}
          height={50}
          className={`transition-all duration-300 ${
            scrolled ? "scale-90" : "scale-100"
          }`}
        />

        {/* MENU */}
        <div className="flex gap-10">
          {[
            ["#about", "TRABALHO"],
            ["#servicos", "SERVIÇOS"],
            ["#processo", "PROCESSOS"],
            ["#stack", "STACK"],
            ["#contact", "CONTATO"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="group relative"
            >
              {label}

              <span
                className="
                  absolute left-0 -bottom-1 h-[2px] w-full
                  origin-left scale-x-0 bg-blue-500
                  transition-transform duration-300
                  group-hover:scale-x-100
                "
              />
            </a>
          ))}
        </div>

        {/* BOTÃO */}
        <div className="group relative overflow-hidden rounded-3xl border border-blue-600">
          
          <span
            className="
              absolute inset-y-0 left-0 w-0
              bg-blue-600 transition-all duration-300
              group-hover:w-full
            "
          />

          <a
            href="#orcament"
            className="
              relative z-10 flex items-center gap-2
              px-4 py-2 text-white
            "
          >
            Fazer Orçamento

            <ArrowRight
              size={14}
              className="
                transition-transform duration-300
                group-hover:translate-x-1
              "
            />
          </a>
        </div>
      </div>
    </nav>
  );
}