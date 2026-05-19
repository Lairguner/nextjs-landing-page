"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";
import Image from "next/image";

const mediaItems = [
  { 
    id: "01", 
    label: "Medios Masivos", 
    img: "/assets/img/medios-masivos.webp",
    description: "TV, Radio y Prensa."
  },
  { 
    id: "02", 
    label: "OOH", 
    img: "/assets/img/ooh.webp",
    description: "Espectaculares, vallas y mobiliario urbano."
  },
  { 
    id: "03", 
    label: "Ecosistema Digital", 
    img: "/assets/img/digital.webp",
    description: "Programmatic, Social Ads y SEM."
  },
  { 
    id: "04", 
    label: "BTL & Activaciones", 
    img: "/assets/img/btl.webp",
    description: "Marketing directo y experiencias en punto de venta."
  },
];

export default function MediaCenter() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="medios" className="py-12 lg:py-20 px-6 lg:px-20 bg-[var(--bg-bone)] text-[var(--text-charcoal)] border-t border-[var(--accent-muted)] relative overflow-hidden">
      {/* Editorial Decorative Elements */}
      <div className="absolute top-10 left-10 hidden lg:block pointer-events-none">
        <span 
          className="text-[0.6rem] font-bold tracking-[0.5em] opacity-20 block"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          VANGUARD / MEDIA HUB
        </span>
      </div>
      <div className="absolute bottom-10 right-10 hidden lg:block pointer-events-none">
        <span className="text-[0.6rem] font-bold tracking-[0.5em] opacity-20 block">
          VOL. 2026 / ISSUE 04
        </span>
      </div>

      <div className="max-w-[1600px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 lg:mb-24 border-b border-black/5 pb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="block text-[0.6rem] lg:text-[0.7rem] uppercase font-bold tracking-[0.5em] mb-2 lg:mb-3 text-[var(--accent-brand)]">
              The Archive
            </span>
            <h2 className="font-display text-[clamp(1.2rem,6vw,1.8rem)] lg:text-[clamp(2.2rem,3vw,2.8rem)] font-light leading-[1.1] lg:leading-none text-black tracking-tighter">
              Central de <br className="hidden lg:block" /><span className="italic text-black lg:block">Medios</span>
            </h2>
          </motion.div>
          
          <div className="mt-6 lg:mt-0 max-w-sm lg:text-right">
            <p className="text-[0.6rem] uppercase tracking-widest font-bold opacity-40 mb-1 lg:mb-2">Concepto</p>
            <p className="text-xs lg:text-base font-normal leading-relaxed text-[var(--text-charcoal)] text-justify hyphens-auto">
              <span className="not-italic font-bold">Omnicanalidad Estratégica.</span> Optimizamos la inversión para asegurar que el mensaje llegue al lugar y momento precisos.
            </p>
          </div>
        </div>

        {/* Gallery Grid / Carousel on Mobile */}
        <div className="flex lg:grid lg:grid-cols-4 gap-6 lg:gap-8 overflow-x-auto lg:overflow-x-visible pb-8 lg:pb-0 snap-x snap-mandatory scrollbar-hide -mx-6 px-6 lg:mx-0 lg:px-0">
          {mediaItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="min-w-[75vw] md:min-w-[45vw] lg:min-w-0 snap-center group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-black/5 border border-black/5 shadow-sm group-hover:shadow-2xl transition-all duration-700 ease-in-out">
                {/* Background Image */}
                <motion.div
                  animate={{ 
                    scale: hoveredId === item.id ? 1.1 : 1,
                    filter: hoveredId === item.id ? "grayscale(0) brightness(0.6)" : "grayscale(0.5) brightness(0.8)"
                  }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0"
                >
                  <Image 
                    src={item.img} 
                    alt={item.label} 
                    fill
                    className="object-cover" 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </motion.div>

                {/* Dark Overlay for Contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40 opacity-70 group-hover:opacity-90 transition-opacity duration-700 z-10" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between z-20">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold tracking-widest text-white group-hover:text-[var(--accent-brand)] transition-colors duration-500 drop-shadow-md">
                      P.{item.id}
                    </span>
                    <motion.div
                      animate={{ rotate: hoveredId === item.id ? 90 : 0 }}
                      className="text-white drop-shadow-md"
                    >
                      <Plus size={20} />
                    </motion.div>
                  </div>

                  <div className="relative">
                    <motion.h3 
                      animate={{ y: hoveredId === item.id ? -10 : 0 }}
                      className="font-display text-2xl lg:text-3xl text-white font-light leading-none mb-4 tracking-tighter drop-shadow-lg"
                    >
                      {item.label}
                    </motion.h3>
                    
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ 
                        opacity: hoveredId === item.id ? 1 : 0,
                        height: hoveredId === item.id ? "auto" : 0
                      }}
                      className="overflow-hidden"
                    >
                      <p className="text-xs text-white/90 font-light leading-relaxed mb-4 max-w-[200px] drop-shadow-md text-justify hyphens-auto">
                        {item.description}
                      </p>
                      <div className="w-12 h-[1px] bg-[var(--accent-brand)] shadow-[0_0_10px_rgba(255,206,0,0.5)]" />
                    </motion.div>
                  </div>
                </div>

                {/* Decorative Borders (Corner style) */}
                <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/20 group-hover:border-[var(--accent-brand)] transition-colors duration-500" />
                <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/20 group-hover:border-[var(--accent-brand)] transition-colors duration-500" />
              </div>
              
              {/* External Label (Clean look) */}
              <div className="mt-6 flex items-center justify-between px-2">
                <span className="text-[0.6rem] font-bold tracking-[0.3em] opacity-40 group-hover:opacity-100 group-hover:text-[var(--accent-brand)] transition-all">
                  Explorar Canal
                </span>
                <div className="h-[1px] flex-grow mx-4 bg-black/5 group-hover:bg-[var(--accent-brand)]/30 transition-all" />
                <span className="text-[0.6rem] font-bold opacity-20">2026</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Decorative Section */}
        <div className="mt-32 flex flex-col lg:flex-row items-center justify-center gap-12 border-t border-black/5 pt-16 opacity-60">
          <div className="flex items-center gap-4">
             <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-brand)]" />
             <span className="text-[0.6rem] font-bold uppercase tracking-[0.4em]">Ecosistema Integrado</span>
          </div>
          <div className="flex items-center gap-4">
             <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-brand)]" />
             <span className="text-[0.6rem] font-bold uppercase tracking-[0.4em]">Alcance Nacional</span>
          </div>
          <div className="flex items-center gap-4">
             <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-brand)]" />
             <span className="text-[0.6rem] font-bold uppercase tracking-[0.4em]">Data-Driven Strategy</span>
          </div>
        </div>
      </div>
    </section>
  );
}
