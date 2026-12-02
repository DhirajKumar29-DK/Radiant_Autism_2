"use client";

import React from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronRight,
  ShieldCheck,
  Code2,
} from "lucide-react";
import DirectEmailLink from "@/components/common/DirectEmailLink";

export default function Footer() {
  const serviceLinks = [
    { name: "ABA Therapy (Applied Behavior Analysis)", path: "/services/aba-therapy" },
    { name: "Speech and Language Service (SLP)", path: "/services/speech-therapy" },
    { name: "Occupational Therapy (OT)", path: "/services/occupational-therapy" },
    { name: "Life Skills & Group Programs", path: "/services/life-skills" },
  ];

  return (
    <footer className="relative bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800 mt-auto overflow-hidden select-none">
      {/* Background Therapy Photo Image - Balanced Contrast */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/hero_child_therapy.jpg"
          alt="Therapy center facility background"
          className="w-full h-full object-cover object-center opacity-75"
        />
        {/* Balanced Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/75 to-slate-950/85 backdrop-blur-[1px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          {/* Col 1: Logo & Overview */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center bg-white/95 px-4 py-2.5 rounded-2xl shadow-md hover:shadow-lg transition-shadow"
            >
              <img
                src="/radiant-logo.png"
                alt="Radiant Autism Center — Learn, Grow, Thrive"
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering children with autism and determination through compassionate, evidence-based ABA, speech, and occupational therapy supervised by Registered Behaviour Analysts (RBA, Ontario).
            </p>
            <div className="pt-2 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                OAP Covered Services
              </span>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 tracking-wide uppercase text-xs">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Services", path: "/services" },
                { name: "Contact Us", path: "/contact" },
                { name: "Privacy Policy", path: "/privacy-policy" },
                { name: "Refund & Cancellation Policy", path: "/refund-policy" },
                { name: "Terms & Conditions", path: "/terms-and-conditions" },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    className="hover:text-sky-400 flex items-center gap-1.5 transition-colors text-slate-400 hover:translate-x-1 duration-200"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-sky-500" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Specialized Therapy Services (Direct Navigation Links) */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 tracking-wide uppercase text-xs">
              Our Therapy Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {serviceLinks.map((svc) => (
                <li key={svc.path}>
                  <Link
                    href={svc.path}
                    className="hover:text-sky-400 flex items-center gap-1.5 transition-colors text-slate-400 hover:translate-x-1 duration-200"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-blue-500" />
                    <span>{svc.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Hours */}
          <div className="space-y-3.5 text-sm text-slate-400">
            <h3 className="text-white text-base font-bold mb-4 tracking-wide uppercase text-xs">
              Get In Touch
            </h3>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
              <span>Radiant Autism Center, Courtice, Ontario</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-blue-400 shrink-0" />
              <a href="tel:+14374108237" className="hover:text-blue-300 transition-colors">
                437-410-8237
              </a>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
              <div className="flex flex-col gap-1">
                <DirectEmailLink
                  email="akz.can@gmail.com"
                  className="hover:text-blue-300 transition-colors"
                />
                <DirectEmailLink
                  email="shhameed11@gmail.com"
                  className="hover:text-blue-300 transition-colors"
                />
              </div>
            </div>
            <div className="flex items-center gap-3 pt-2 text-xs text-slate-400">
              <Clock className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Mon-Sat: 8 AM - 6 PM | Sunday Closed</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright, Legal Links & Developer Credit */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Radiant Autism Center. All Rights Reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-slate-400 font-medium">
            <Link href="/privacy-policy" className="hover:text-sky-400 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-slate-700">•</span>
            <Link href="/refund-policy" className="hover:text-sky-400 transition-colors">
              Refund Policy
            </Link>
            <span className="text-slate-700">•</span>
            <Link href="/terms-and-conditions" className="hover:text-sky-400 transition-colors">
              Terms & Conditions
            </Link>
          </div>

          <div className="flex items-center gap-2 text-slate-400">
            <Code2 className="w-3.5 h-3.5 text-sky-400" />
            <span>Designed & Developed by</span>
            <a
              href="https://nighwantech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold text-sky-400 hover:text-sky-300 underline underline-offset-4 decoration-sky-400/50 hover:decoration-sky-300 transition-colors"
            >
              Nighwan Technology
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
