"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Geography from "@/components/Geography";
import Services from "@/components/Services";
import MediaCenter from "@/components/MediaCenter";
import ContactSection from "@/components/ContactSection";
import ContactDrawer from "@/components/ContactDrawer";
import Footer from "@/components/Footer";

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <main>
      <Navbar onOpenContact={() => setIsContactOpen(true)} />
      <Hero onOpenContact={() => setIsContactOpen(true)} />
      <Geography />
      <Services />
      <MediaCenter />
      <ContactSection onOpenDrawer={() => setIsContactOpen(true)} />
      <ContactDrawer isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <Footer />
    </main>
  );
}
