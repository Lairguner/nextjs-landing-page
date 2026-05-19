"use client";

import { motion } from "framer-motion";

export default function ContactSection({ onOpenDrawer }: { onOpenDrawer: () => void }) {
  return (
    <section id="contacto" className="relative bg-[var(--text-charcoal)] py-8 lg:py-12 overflow-hidden">
      {/* Texture Overlays */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle Radial Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,206,0,0.03),transparent_70%)]" />

        {/* Grain/Noise Texture */}
        <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <filter id="noiseFilterContact">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilterContact)" />
          </svg>
        </div>
      </div>

      {/* Marca de Agua Monumental */}
      <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 pointer-events-none select-none leading-[0.8] opacity-[0.03]">
        <span className="font-display text-[25vw] text-white">VANGUARD</span>
      </div>

      <div className="relative z-10 px-6 lg:px-20 text-center max-w-5xl mx-auto">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.75 }}
          className="block text-[var(--accent-brand)] text-xs font-bold tracking-[0.4em] mb-4"
        >
          Ready for the next level?
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-3xl lg:text-5xl text-white font-light leading-tight mb-8"
        >          Transformemos su visión en una <br />
          <span className="italic text-white">influencia dominante</span>
        </motion.h2>

        <div className="flex justify-center mt-4">
          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,1)" }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenDrawer}
            className="group relative flex items-center gap-4 bg-white/90 backdrop-blur-md p-4 lg:p-5 border-l-4 border-[var(--accent-brand)] transition-all duration-300"
          >
            <div className="text-left">
              <span className="block text-[0.6rem] font-bold tracking-[0.3em] text-[var(--text-charcoal)]/60 mb-0.5">Contacto</span>
              <span className="font-display text-lg lg:text-xl italic text-[var(--text-charcoal)] flex items-center gap-3">
                Iniciar conversación
                <svg
                  className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 12H19M19 12L13 6M19 12L13 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
