"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

export default function Navbar({ onOpenContact }: { onOpenContact: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Estrategia", href: "#hero" },
    { name: "Hub", href: "#medios" },
    { name: "Unidades", href: "#servicios" },
    { name: "Omnicanalidad", href: "#geografia" },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        className="fixed top-0 left-0 w-full z-[80] bg-[var(--bg-bone)]/80 backdrop-blur-md border-b border-[var(--accent-muted)]/30 pt-0 pb-2 flex flex-col items-center gap-0"
      >
        <Link href="/" className="relative flex justify-center h-[55px] lg:h-[70px] w-full">
          <svg viewBox="0 0 400 100" className="absolute -top-1 lg:-top-3 h-[60px] lg:h-[80px] w-auto transition-transform duration-300 hover:scale-105 select-none">
            <text x="50%" y="60%" textAnchor="middle" fill="var(--text-charcoal)" className="font-display font-light tracking-[0.25em] text-3xl lg:text-4xl italic">VANGUARD</text>
            <text x="50%" y="85%" textAnchor="middle" fill="var(--text-charcoal)" className="font-main font-bold tracking-[0.4em] text-[0.55rem] lg:text-[0.65rem] opacity-60">MARKETING HOLDING</text>
          </svg>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-12">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-[0.7rem] uppercase font-bold tracking-[0.3em] text-[var(--text-charcoal)] transition-opacity hover:opacity-50"
            >
              {item.name}
            </Link>
          ))}
          <button
            onClick={onOpenContact}
            className="text-[0.7rem] uppercase font-bold tracking-[0.3em] text-[var(--text-charcoal)] transition-opacity hover:opacity-50"
          >
            Contacto
          </button>
        </nav>

        {/* Hamburger Trigger (for mobile, kept at right via absolute if needed or just simple here) */}
        <div 
          className="lg:hidden absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2 cursor-pointer z-[100]" 
          onClick={toggleMenu}
        >
          <div className="w-8 h-[2px] bg-[var(--text-charcoal)]"></div>
          <div className="w-8 h-[2px] bg-[var(--text-charcoal)]"></div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <div
              onClick={toggleMenu}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[85] lg:hidden"
            />
            <div
              className="fixed top-0 right-0 bottom-0 w-[85%] bg-[var(--bg-bone)] z-[90] lg:hidden flex flex-col px-10 shadow-2xl overflow-y-auto py-10"
            >
              <div className="flex flex-col gap-8">
                <div className="relative flex justify-center h-[60px] w-full mb-2">
                  <svg viewBox="0 0 400 100" className="absolute top-0 h-[65px] w-auto select-none">
                    <text x="50%" y="60%" textAnchor="middle" fill="var(--text-charcoal)" className="font-display font-light tracking-[0.25em] text-3xl italic">VANGUARD</text>
                    <text x="50%" y="85%" textAnchor="middle" fill="var(--text-charcoal)" className="font-main font-bold tracking-[0.4em] text-[0.55rem] opacity-60">MARKETING HOLDING</text>
                  </svg>
                </div>
                <span className="text-[0.6rem] uppercase font-bold tracking-[0.4em] opacity-40 mb-2 text-center">Navegación</span>
                
                {menuItems.map((item) => (
                  <div key={item.name} className="text-center">
                    <Link
                      href={item.href}
                      onClick={toggleMenu}
                      className="font-display text-2xl font-light italic text-[var(--text-charcoal)] hover:text-[var(--accent-brand)] transition-colors"
                    >
                      {item.name}
                    </Link>
                  </div>
                ))}
                
                <div className="text-center">
                  <button
                    onClick={() => {
                      toggleMenu();
                      onOpenContact();
                    }}
                    className="font-display text-2xl font-light italic text-[var(--text-charcoal)] hover:text-[var(--accent-brand)] transition-colors"
                  >
                    Contacto
                  </button>
                </div>
              </div>

              <div className="mt-auto pt-10 pb-4 opacity-30 text-[0.6rem] uppercase font-bold tracking-[0.3em] text-center">
                VANGUARD MARKETING HOLDING © 2026<br />
                ESTRATEGIA • RELACIONES • EJECUCIÓN
              </div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
