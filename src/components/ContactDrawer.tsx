"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface ContactDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactDrawer({ isOpen, onClose }: ContactDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-xl bg-[var(--bg-bone)] z-[101] shadow-2xl p-10 lg:p-20 overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-10 right-10 text-4xl font-thin hover:rotate-90 transition-transform duration-300"
            >
              &times;
            </button>

            <div className="mb-6 flex justify-center h-[55px] w-full">
              <svg viewBox="0 0 400 100" className="h-[60px] w-auto select-none">
                <text x="50%" y="60%" textAnchor="middle" fill="var(--text-charcoal)" className="font-display font-light tracking-[0.25em] text-3xl italic">VANGUARD</text>
                <text x="50%" y="85%" textAnchor="middle" fill="var(--text-charcoal)" className="font-main font-bold tracking-[0.4em] text-[0.55rem] opacity-60">MARKETING HOLDING</text>
              </svg>
            </div>

            <div className="mt-4">
              <span className="text-[0.6rem] font-bold tracking-[0.4em] opacity-40 mb-8 block uppercase">
                Iniciemos una conversación
              </span>
              <h2 className="font-display text-2xl lg:text-4xl font-light leading-tight mb-16 text-black tracking-tighter">
                Estrategia y dominancia para <br />
                <span className="italic text-black">marcas líderes</span>
              </h2>

              <form className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="relative group">
                    <label className="block text-[0.6rem] font-bold uppercase tracking-widest text-black/40 mb-2 group-focus-within:text-[var(--accent-brand)] transition-colors">
                      Nombre Completo
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. Alejandro Valdés"
                      className="w-full bg-transparent border-b border-neutral-300 focus:border-[var(--accent-brand)] outline-none py-2 font-display text-lg lg:text-xl font-light transition-all placeholder:text-neutral-300"
                    />
                  </div>

                  <div className="relative group">
                    <label className="block text-[0.6rem] font-bold uppercase tracking-widest text-black/40 mb-2 group-focus-within:text-[var(--accent-brand)] transition-colors">
                      Empresa / Organización
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. Vanguard Marketing"
                      className="w-full bg-transparent border-b border-neutral-300 focus:border-[var(--accent-brand)] outline-none py-2 font-display text-lg lg:text-xl font-light transition-all placeholder:text-neutral-300"
                    />
                  </div>

                  <div className="relative group">
                    <label className="block text-[0.6rem] font-bold uppercase tracking-widest text-black/40 mb-2 group-focus-within:text-[var(--accent-brand)] transition-colors">
                      Correo Corporativo
                    </label>
                    <input
                      type="email"
                      placeholder="ejemplo@empresa.com"
                      className="w-full bg-transparent border-b border-neutral-300 focus:border-[var(--accent-brand)] outline-none py-2 font-display text-lg lg:text-xl font-light transition-all placeholder:text-neutral-300"
                    />
                  </div>

                  <div className="relative group">
                    <label className="block text-[0.6rem] font-bold uppercase tracking-widest text-black/40 mb-2 group-focus-within:text-[var(--accent-brand)] transition-colors">
                      Asunto de interés
                    </label>
                    <select
                      className="w-full bg-transparent border-b border-neutral-300 focus:border-[var(--accent-brand)] outline-none py-2 font-display text-lg lg:text-xl font-light transition-all appearance-none cursor-pointer"
                    >
                      <option value="">Seleccione una opción</option>
                      <option value="rp">Relaciones Públicas</option>
                      <option value="produccion">Producción Publicitaria</option>
                      <option value="eventos">Eventos de Alto Nivel</option>
                      <option value="consultoria">Consultoría Estratégica</option>
                      <option value="academy">Academy / Capacitación</option>
                    </select>
                  </div>
                </div>

                <div className="relative group">
                  <label className="block text-[0.6rem] font-bold uppercase tracking-widest text-black/40 mb-2 group-focus-within:text-[var(--accent-brand)] transition-colors">
                    Breve descripción del proyecto
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Cuéntanos cómo podemos elevar tu marca..."
                    className="w-full bg-transparent border-b border-neutral-300 focus:border-[var(--accent-brand)] outline-none py-2 font-display text-lg lg:text-xl font-light transition-all resize-none placeholder:text-neutral-300"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.01, backgroundColor: "#000" }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full bg-[var(--text-charcoal)] text-[var(--bg-bone)] py-5 text-[0.65rem] font-bold tracking-[0.4em] uppercase transition-colors shadow-lg"
                >
                  Enviar solicitud estratégica
                </motion.button>
              </form>

              <div className="mt-20 pt-10 border-t border-neutral-200 opacity-40 text-[0.55rem] font-bold tracking-[0.3em] uppercase">
                Vanguard Marketing Holding © 2026<br />
                Estrategia • Relaciones • Ejecución
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
