"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const units = [
  {
    id: "Relaciones Públicas",
    title: "Relaciones Públicas",
    quote: "La reputación es el activo más valioso.",
    img: "/assets/img/rp.webp",
    desc: "Gestionamos la percepción de tu marca ante los stakeholders más importantes. Construimos vínculos de autoridad y confianza.",
  },
  {
    id: "Producción Publicitaria",
    title: "Producción Publicitaria",
    quote: "Estética editorial, impacto comercial.",
    img: "/assets/img/produccion.webp",
    desc: "Contenido visual de alto impacto (foto y video) que refleja el ADN de la marca con estándares premium.",
  },
  {
    id: "Eventos",
    title: "Eventos",
    quote: "Experiencias que se vuelven memorables.",
    img: "/assets/img/eventos.webp",
    desc: "Diseño y producción de eventos exclusivos donde la marca y el consumidor conectan de forma emocional.",
  },
  {
    id: "Consultoría en Marketing y Ventas",
    title: "Consultoría en Marketing y Ventas",
    quote: "Estrategia basada en resultados.",
    img: "/assets/img/consultoria.webp",
    desc: "Diagnóstico y optimización comercial para acelerar el crecimiento y maximizar la rentabilidad.",
  },
  {
    id: "Academy",
    title: "Academy",
    quote: "El conocimiento es el diferencial.",
    img: "/assets/img/academy.webp",
    desc: "Formación especializada y workshops para equipos de alto rendimiento en ventas y branding.",
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="servicios" className="py-12 lg:py-20 px-6 lg:px-20 bg-[var(--text-charcoal)] text-white border-t border-white/5 overflow-hidden relative font-sans">
      {/* Texture Overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,206,0,0.03),transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <filter id="noiseFilter">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)" />
          </svg>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="font-display text-[clamp(1.8rem,4vw,2.5rem)] lg:text-[clamp(2.2rem,3vw,2.8rem)] font-light leading-tight mb-12 lg:mb-16 text-white tracking-tighter"
        >
          Unidades de <span className="italic text-white">Negocio</span>
        </motion.h2>

        <div className="flex flex-col lg:flex-row h-auto lg:h-[600px] w-full gap-3 lg:gap-4 items-stretch">
          {units.map((unit, index) => (
            <motion.div
              key={unit.id}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              animate={{ 
                flex: activeIndex === index ? (typeof window !== 'undefined' && window.innerWidth < 1024 ? 12 : 4) : 1,
                minHeight: activeIndex === index ? "400px" : "80px"
              }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden group cursor-pointer border border-white/10 bg-[#151515]"
            >
              {/* Background Image */}
              <motion.div 
                className="absolute inset-0 z-0"
                animate={{ 
                  opacity: activeIndex === index ? 1 : 0.2,
                  scale: activeIndex === index ? 1.05 : 1.2
                }}
                transition={{ duration: 1.5 }}
              >
                <Image 
                  src={unit.img} 
                  alt={unit.title} 
                  fill
                  className="object-cover saturate-[0.6] contrast-[1.2] brightness-[0.8]" 
                  sizes="(max-width: 1024px) 100vw, 20vw"
                />
              </motion.div>

              {/* Title (When Collapsed) */}
              <motion.div 
                className="absolute inset-0 flex items-center justify-center z-10"
                animate={{ opacity: activeIndex === index ? 0 : 1 }}
              >
                <span className="font-display text-lg lg:text-xl font-light tracking-tighter lg:-rotate-90 whitespace-nowrap opacity-40 group-hover:opacity-100 transition-opacity text-white italic">
                  {unit.id}
                </span>
              </motion.div>

              {/* Expanded Content */}
              <motion.div 
                className="absolute inset-0 p-8 lg:p-10 flex flex-col justify-end bg-gradient-to-t from-black via-black/40 to-transparent z-20 pointer-events-none"
                animate={{ 
                  opacity: activeIndex === index ? 1 : 0,
                  y: activeIndex === index ? 0 : 20
                }}
              >
                <h3 className="font-display text-xl lg:text-3xl text-white font-light italic mb-4 leading-none tracking-tighter">
                  {unit.title}
                </h3>
                <p className="font-display text-sm lg:text-lg text-[var(--accent-brand)]/80 italic mb-4 max-w-md">
                   "{unit.quote}"
                </p>
                <p className="text-white font-normal text-xs lg:text-sm max-w-xs lg:max-w-sm leading-relaxed mb-6 lg:mb-8 font-sans text-justify hyphens-auto">
                  {unit.desc}
                </p>
                <div className="pointer-events-auto">
                    <a href="#contacto" className="group/btn flex items-center gap-4 text-white text-[0.65rem] lg:text-[0.7rem] uppercase font-black tracking-widest border-b border-white w-fit pb-1 hover:text-[var(--accent-brand)] hover:border-[var(--accent-brand)] transition-colors font-sans">
                      <span>Desplegar Estrategia</span>
                      <ArrowUpRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
