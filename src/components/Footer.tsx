import { Camera, User, Globe } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    { name: "Instagram", icon: <Camera size={14} />, href: "#" },
    { name: "LinkedIn", icon: <User size={14} />, href: "#" },
    { name: "Facebook", icon: <Globe size={14} />, href: "#" },
  ];

  return (
    <footer className="py-16 px-6 lg:px-20 bg-white border-t border-[var(--accent-muted)]">
      <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row justify-between items-center gap-10">
        
        {/* Copyright Section */}
        <div className="flex flex-col gap-2 items-center lg:items-start order-3 lg:order-1">
          <p className="text-[0.6rem] uppercase font-bold tracking-[0.2em] opacity-60 text-center lg:text-left">
            VANGUARD MARKETING HOLDING © 2026.
          </p>
          <p className="text-[0.5rem] uppercase font-bold tracking-[0.1em] opacity-40">
            Todos los derechos reservados.
          </p>
        </div>

        {/* Branding Tagline */}
        <div className="text-[0.6rem] uppercase font-bold tracking-[0.4em] opacity-60 order-1 lg:order-2">
          Estrategia • Relaciones • Ejecución
        </div>

        {/* Social Media Links */}
        <div className="flex items-center gap-6 order-2 lg:order-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              className="group flex items-center gap-2 text-[0.6rem] uppercase font-bold tracking-[0.2em] opacity-60 hover:opacity-100 hover:text-[var(--accent-brand)] transition-all duration-300"
              aria-label={social.name}
            >
              <span className="transition-transform duration-300 group-hover:-translate-y-0.5">
                {social.icon}
              </span>
              <span className="hidden sm:inline">{social.name}</span>
            </a>
          ))}
        </div>

      </div>
    </footer>
  );
}
