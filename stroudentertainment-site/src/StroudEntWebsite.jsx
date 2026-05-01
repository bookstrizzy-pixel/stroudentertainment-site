import React from "react";
import { motion } from "framer-motion";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";
import { Calendar, Camera, Music, Play, Star, Mail, Instagram, Headphones, Users } from "lucide-react";

export default function StroudEntWebsite() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] overflow-hidden">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8F6F12] text-black shadow-lg shadow-[#D4AF37]/20">
              <Play size={18} fill="black" />
            </div>
            <div>
              <p className="text-lg font-semibold tracking-[0.22em]">STROUD</p>
              <p className="-mt-1 text-xs tracking-[0.35em] text-[#D4AF37]">ENTERTAINMENT</p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#services" className="hover:text-[#D4AF37]">Services</a>
            <a href="#talent" className="hover:text-[#D4AF37]">DJ Strizzy</a>
            <a href="#events" className="hover:text-[#D4AF37]">Events</a>
            <a href="#contact" className="hover:text-[#D4AF37]">Contact</a>
          </nav>
          <a href="#contact"><Button className="rounded-full bg-[#D4AF37] px-5 py-2 text-black hover:bg-[#f1cd59]">Book Now</Button></a>
        </div>
      </header>

      <section className="relative flex min-h-screen items-center justify-center px-6 pt-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.18),transparent_38%)]" />
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D4AF37]/20" />
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.45em] text-[#D4AF37]">Premium Event Experiences</p>
          <h1 className="text-5xl font-semibold tracking-tight md:text-7xl lg:text-8xl">Entertainment That Feels <span className="text-[#D4AF37]">Elevated.</span></h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-white/70">Stroud Entertainment delivers unforgettable DJ services, private event entertainment, brand activations, and curated experiences built to move the room.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#contact"><Button className="h-12 rounded-full bg-[#D4AF37] px-8 text-black hover:bg-[#f1cd59]">Book Stroud Entertainment</Button></a>
            <a href="#services"><Button variant="outline" className="h-12 rounded-full border-white/20 bg-white/5 px-8 text-white hover:bg-white/10">View Services</Button></a>
          </div>
        </motion.div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="text-sm uppercase tracking-[0.35em] text-[#D4AF37]">What We Do</p><h2 className="mt-3 text-4xl font-semibold md:text-5xl">Luxury energy for every event.</h2></div>
          <p className="max-w-xl text-white/60">From intimate private parties to large-scale celebrations, we bring professional sound, polished presentation, and crowd-focused entertainment.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { icon: Music, title: "DJ Services", text: "High-energy music curation for weddings, corporate events, nightlife, and private celebrations." },
            { icon: Calendar, title: "Event Production", text: "Professional planning support, run-of-show flow, announcements, and entertainment coordination." },
            { icon: Camera, title: "Brand Experiences", text: "Memorable activations, content-friendly moments, and elevated presentation for your audience." },
          ].map((item) => (<Card key={item.title} className="rounded-3xl border-white/10 bg-white/[0.04] shadow-2xl shadow-black/30"><CardContent className="p-8"><item.icon className="mb-8 text-[#D4AF37]" size={34} /><h3 className="text-2xl font-semibold">{item.title}</h3><p className="mt-4 leading-7 text-white/60">{item.text}</p></CardContent></Card>))}
        </div>
      </section>

      <section id="talent" className="border-y border-white/10 bg-white/[0.03] px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div className="relative"><div className="absolute inset-0 rounded-full bg-[#D4AF37]/20 blur-3xl" /><div className="relative rounded-[2rem] border border-[#D4AF37]/30 bg-black p-10 text-center shadow-2xl shadow-[#D4AF37]/10"><Headphones className="mx-auto mb-6 text-[#D4AF37]" size={64} /><h3 className="text-5xl font-black italic tracking-tight"><span className="text-[#D4AF37]">DJ</span> STRIZZY</h3><div className="mx-auto mt-8 h-1 w-40 rounded-full bg-[#D4AF37]" /><p className="mt-6 text-white/60">Bringing energy. Creating memories.</p></div></div>
          <div><p className="text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Featured Talent</p><h2 className="mt-3 text-4xl font-semibold md:text-5xl">Meet DJ Strizzy.</h2><p className="mt-6 text-lg leading-8 text-white/65">Built for events that need more than a playlist, DJ Strizzy brings crowd control, clean transitions, sharp timing, and the right energy from start to finish.</p><div className="mt-8 grid gap-4 sm:grid-cols-3">{[[Star, "Premium Sound"],[Users, "Crowd Focused"],[Play, "Event Ready"]].map(([Icon, label]) => (<div key={label} className="rounded-2xl border border-white/10 bg-black/50 p-5"><Icon className="mb-3 text-[#D4AF37]" size={24} /><p className="font-medium">{label}</p></div>))}</div></div>
        </div>
      </section>

      <section id="events" className="mx-auto max-w-7xl px-6 py-24"><div className="text-center"><p className="text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Perfect For</p><h2 className="mt-3 text-4xl font-semibold md:text-5xl">Your next unforgettable night.</h2></div><div className="mt-12 grid gap-4 md:grid-cols-4">{['Weddings', 'Corporate Events', 'Private Parties', 'Nightlife', 'Festivals', 'Community Events', 'VIP Experiences', 'Brand Launches'].map((event) => (<div key={event} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center text-white/75 hover:border-[#D4AF37]/50 hover:text-white">{event}</div>))}</div></section>

      <section id="contact" className="px-6 pb-24"><div className="mx-auto max-w-5xl rounded-[2rem] border border-[#D4AF37]/30 bg-gradient-to-br from-[#161616] to-black p-10 text-center shadow-2xl shadow-[#D4AF37]/10 md:p-16"><p className="text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Book The Experience</p><h2 className="mt-3 text-4xl font-semibold md:text-6xl">Ready to elevate your event?</h2><p className="mx-auto mt-6 max-w-2xl text-white/60">Tell us about your date, location, event type, and vision. We’ll help create the right entertainment experience.</p><div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"><a href="mailto:booking@stroudentertainment.com"><Button className="h-12 rounded-full bg-[#D4AF37] px-8 text-black hover:bg-[#f1cd59]"><Mail className="mr-2" size={18} /> Email Us</Button></a><a href="https://instagram.com" target="_blank" rel="noreferrer"><Button variant="outline" className="h-12 rounded-full border-white/20 bg-white/5 px-8 text-white hover:bg-white/10"><Instagram className="mr-2" size={18} /> Instagram</Button></a></div></div></section>
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/45">© 2026 Stroud Entertainment. All rights reserved. | stroudentertainment.com</footer>
    </div>
  );
}
