"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero({ onOpenContact }: { onOpenContact: () => void }) {
  const lineVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as any, // ease-out-expo
      },
    },
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.8,
        ease: [0.16, 1, 0.3, 1] as any,
      },
    },
  };

  return (
    <section className="relative w-full min-h-[70vh] lg:min-h-[80vh] overflow-hidden bg-[var(--bg-bone)] flex items-start pb-12 lg:pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full items-start px-6 lg:px-20 pt-10 lg:pt-12">
        
        {/* Content Column */}
        <motion.div
          className="col-span-1 lg:col-span-8 z-10 mt-[110px]"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.span
            variants={lineVariants}
            className="block text-[0.65rem] lg:text-[0.75rem] font-bold tracking-[0.5em] opacity-60 mb-6 lg:mb-10 text-[var(--text-charcoal)]"
          >
            Vanguard — Estrategia y dominancia
          </motion.span>

          <motion.h1
            className="font-display text-[clamp(1.8rem,4vw,2.5rem)] lg:text-[clamp(2.2rem,4vw,3rem)] leading-[1.2] lg:leading-[1.1] font-light text-black m-0 max-w-xl lg:max-w-2xl w-full tracking-tighter"
            variants={containerVariants}
          >
            <motion.span variants={lineVariants} className="block">
              Elevamos el estándar del
            </motion.span>
            <motion.span variants={lineVariants} className="block italic">
              <span className="relative inline-block text-black">
                marketing estratégico
                <motion.span 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-1 lg:bottom-2 left-0 h-[0.1em] bg-[var(--accent-brand)]/40 -z-10"
                />
              </span>
            </motion.span>
          </motion.h1>

          {/* Mobile Image (Only visible on small screens) */}
          <motion.div 
            variants={imageVariants}
            className="mt-10 lg:hidden w-full aspect-[4/3] border border-[var(--accent-muted)] overflow-hidden bg-[#e3e2e0] relative"
          >
            <Image 
              src="/assets/img/hero-main.webp" 
              alt="VANGUARD Strategic Vision" 
              fill
              priority
              className="object-cover saturate-[0.8] contrast-[1.1]" 
            />
          </motion.div>

          <motion.div variants={lineVariants} className="mt-8 lg:mt-10 max-w-[calc(32rem-3px)]">
            <p className="font-display text-lg lg:text-xl font-light leading-relaxed text-[var(--text-charcoal)]/80 text-justify hyphens-auto w-full">
              En <span className="font-bold text-[var(--text-charcoal)]">VANGUARD Marketing Holding</span> integramos visión comercial, relaciones de alto nivel y ejecución impecable para marcas que dominan el mercado.
            </p>
            <div className="mt-12 lg:mt-14">
              <button
                onClick={onOpenContact}
                className="inline-block font-main text-[0.65rem] lg:text-[0.7rem] font-black uppercase tracking-[0.4em] text-[var(--text-charcoal)] border-b-[2px] border-[var(--text-charcoal)] pb-2 transition-all hover:text-[var(--accent-brand)] hover:border-[var(--accent-brand)]"
              >
                Contáctanos
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Desktop Visual Column */}
        <motion.div
          className="hidden lg:block absolute right-0 top-0 w-[60vw] h-full overflow-hidden bg-[#e3e2e0]"
          initial="hidden"
          animate="visible"
          variants={imageVariants}
          style={{
            maskImage: "linear-gradient(to right, transparent, black 50%)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 50%)",
          }}
        >
          <Image 
            src="/assets/img/hero-main.webp" 
            alt="VANGUARD Strategic Vision" 
            fill
            priority
            className="object-cover object-center saturate-[0.8] contrast-[1.1] brightness-[1.05] opacity-90"
          />
        </motion.div>
      </div>
    </section>
  );
}
