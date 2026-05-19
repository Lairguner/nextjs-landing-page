"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

const cities = [
  { 
    id: "01", 
    name: "CDMX", 
    img: "/assets/img/cdmx.webp",
    subtitle: "Centro de Operaciones Globales",
    desc: "Nuestra sede principal en el corazón financiero del país, conectando marcas con el epicentro de la toma de decisiones."
  },
  { 
    id: "02", 
    name: "Puebla", 
    img: "/assets/img/puebla.webp",
    subtitle: "Hub Estratégico Industrial",
    desc: "Punto clave para la logística y el desarrollo de mercados en crecimiento acelerado y consolidación empresarial."
  },
  { 
    id: "03", 
    name: "Veracruz", 
    img: "/assets/img/veracruz.webp",
    subtitle: "Conexión Marítima y Comercial",
    desc: "Puerta de entrada al comercio internacional, donde la influencia se expande más allá de las fronteras nacionales."
  },
];

export default function Geography() {
  const [activeCity, setActiveCity] = useState(cities[0]);

  return (
    <section id="geografia" className="py-12 lg:py-20 px-6 lg:px-20 bg-[var(--bg-bone)] text-[var(--text-charcoal)] border-t border-[var(--accent-muted)]">
      <div className="max-w-[1600px] mx-auto">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          className="block text-[0.7rem] uppercase font-bold tracking-[0.5em] mb-16"
        >
          Presencia Estratégica
        </motion.span>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Left: Interactive List */}
          <div className="lg:col-span-5 space-y-12 lg:space-y-16 order-2 lg:order-1">
            <div className="space-y-4">
              <h2 className="font-display text-[clamp(1.8rem,4vw,2.5rem)] lg:text-[clamp(2.2rem,3vw,2.8rem)] font-light leading-tight tracking-tighter text-black">
                Hub de <br /><span className="italic text-black">Influencia Regional</span>
              </h2>
              <p className="text-sm lg:text-base font-normal leading-relaxed max-w-lg text-[var(--text-charcoal)] text-justify hyphens-auto">
                Conectamos los puntos estratégicos de México. Operamos con equipos especializados en las ciudades clave:
              </p>
            </div>

            <div className="flex flex-col border-t border-[var(--accent-muted)]">
              {cities.map((city) => (
                <div
                  key={city.name}
                  onMouseEnter={() => setActiveCity(city)}
                  onClick={() => setActiveCity(city)}
                  className="group py-8 lg:py-10 border-b border-[var(--accent-muted)] cursor-pointer"
                >
                  <div className="flex items-baseline gap-6">
                    <span className={`text-[0.6rem] font-bold transition-colors duration-500 ${activeCity.name === city.name ? "text-[var(--accent-brand)]" : "opacity-30"}`}>
                      {city.id}
                    </span>
                    <h3 className={`font-display text-2xl lg:text-3xl font-light transition-all duration-500 ${activeCity.name === city.name ? "translate-x-4 text-[var(--text-charcoal)]" : "text-[var(--text-charcoal)]/40 group-hover:text-[var(--text-charcoal)]/100"}`}>
                      {city.name}
                    </h3>
                  </div>
                  
                  <AnimatePresence>
                    {activeCity.name === city.name && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        {/* Mobile Image: Integrated into accordion */}
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="lg:hidden mt-6 aspect-video w-full overflow-hidden border border-[var(--accent-muted)] relative"
                        >
                          <Image 
                            src={city.img} 
                            alt={city.name} 
                            fill
                            className="object-cover saturate-[0.8] contrast-[1.1]" 
                            sizes="(max-width: 1024px) 100vw, 0vw"
                          />
                        </motion.div>

                        <p className="mt-6 lg:mt-8 text-sm lg:text-base font-normal leading-relaxed max-w-lg text-[var(--text-charcoal)] text-justify hyphens-auto">
                          {city.desc}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Large Visual Frame (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-40 order-1 lg:order-2">
            <div className="relative aspect-[4/5] lg:aspect-[16/10] bg-neutral-200 overflow-hidden border border-[var(--accent-muted)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCity.img}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image 
                    src={activeCity.img} 
                    alt={activeCity.name} 
                    fill
                    className="object-cover saturate-[0.85] contrast-[1.1] brightness-[1.02]" 
                    sizes="(min-width: 1024px) 60vw, 0vw"
                  />
                  <div className="absolute inset-0 bg-[var(--text-charcoal)]/10 mix-blend-multiply" />
                </motion.div>
              </AnimatePresence>

              {/* Caption Overlay */}
              <div className="absolute bottom-10 left-10 z-20">
                <motion.div
                  key={activeCity.subtitle}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/90 backdrop-blur-md p-6 border-l-4 border-[var(--accent-brand)]"
                >
                  <span className="block text-[0.6rem] uppercase font-bold tracking-[0.3em] mb-1">Localización</span>
                  <span className="font-display text-xl italic">{activeCity.subtitle}</span>
                </motion.div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
