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
import SocialIcons from "@/components/common/SocialIcons";

export default function Footer() {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact Us", path: "/contact" },
  ];

  const serviceLinks = [
    { name: "ABA Therapy (Applied Behavior Analysis)", path: "/services/aba-therapy" },
    { name: "Speech and Language Service (SLP)", path: "/services/speech-therapy" },
    { name: "Occupational Therapy (OT)", path: "/services/occupational-therapy" },
    { name: "Life Skills & Group Programs", path: "/services/life-skills" },
  ];

  return (
    <footer className="relative mt-auto overflow-hidden select-none">
      {/* Top Curved Wave Edge (Preserves our #233F8C wave design) */}
      <div className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block w-full h-10 sm:h-14 md:h-16"
          aria-hidden="true"
        >
          <path
            d="M0,44 C320,4 620,0 920,26 C1160,46 1320,44 1440,20 L1440,72 L0,72 Z"
            fill="#233F8C"
          />
        </svg>
      </div>

      {/* Main #233F8C Royal Blue Footer Body */}
      <div className="relative -mt-px bg-gradient-to-b from-[#233F8C] via-[#1f3880] to-[#172b66] text-slate-200 pt-8 pb-8">
        {/* Subtle Decorative Curved Wave Line Overlay */}
        <svg
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.07]"
          aria-hidden="true"
        >
          <path d="M-100,340 Q420,140 940,290 T1560,180" fill="none" stroke="white" strokeWidth="2" />
          <path d="M-100,380 Q460,180 980,330 T1560,220" fill="none" stroke="white" strokeWidth="1.5" />
          <path d="M200,-40 Q680,180 1240,80" fill="none" stroke="white" strokeWidth="1.5" />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* 4-Column Content Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
            {/* Col 1: Logo & Overview */}
            <div className="space-y-4">
              <Link
                href="/"
                className="inline-flex items-center bg-white/95 px-4 py-2.5 rounded-2xl shadow-md hover:shadow-lg transition-shadow"
              >
                <img
                  src="/radiant-logo.png"
                  alt="Radiant Autism Center — Learn, Grow, Thrive"
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </Link>
              <p className="text-slate-200/90 text-sm leading-relaxed">
                Empowering children with autism and determination through compassionate, evidence-based ABA, speech, and occupational therapy supervised by Registered Behaviour Analysts (RBA, Ontario).
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/35 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  OAP Covered Services
                </span>
                <SocialIcons size="md" />
              </div>
            </div>

            {/* Col 2: Quick Navigation */}
            <div>
              <h3 className="text-white font-bold mb-4 tracking-wide uppercase text-xs">
                Quick Navigation
              </h3>
              <ul className="space-y-2.5 text-sm">
                {quickLinks.map((item) => (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      className="text-slate-200/90 hover:text-white flex items-center gap-1.5 transition-all hover:translate-x-1 duration-200"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Our Therapy Services */}
            <div>
              <h3 className="text-white font-bold mb-4 tracking-wide uppercase text-xs">
                Our Therapy Services
              </h3>
              <ul className="space-y-2.5 text-sm">
                {serviceLinks.map((svc) => (
                  <li key={svc.path}>
                    <Link
                      href={svc.path}
                      className="text-slate-200/90 hover:text-white flex items-center gap-1.5 transition-all hover:translate-x-1 duration-200"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                      <span>{svc.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Get In Touch */}
            <div className="space-y-3.5 text-sm text-slate-200/90">
              <h3 className="text-white font-bold mb-4 tracking-wide uppercase text-xs">
                Get In Touch
              </h3>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sky-300 shrink-0 mt-1" />
                <span>Radiant Autism Center, Courtice, Ontario</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-sky-300 shrink-0" />
                <a href="tel:+14374108237" className="hover:text-white transition-colors">
                  437-410-8237
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-sky-300 shrink-0 mt-1" />
                <div className="flex flex-col gap-1">
                  <DirectEmailLink
                    email="akz.can@gmail.com"
                    className="hover:text-white transition-colors"
                  />
                  <DirectEmailLink
                    email="shhameed11@gmail.com"
                    className="hover:text-white transition-colors"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 pt-1 text-xs text-slate-300">
                <Clock className="w-4 h-4 text-sky-300 shrink-0" />
                <span>Mon-Sat: 8 AM - 6 PM | Sunday Closed</span>
              </div>
            </div>
          </div>

          {/* Bottom Copyright, Legal Links & Developer Credit */}
          <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-slate-300">
            <p>© {new Date().getFullYear()} Radiant Autism Center. All Rights Reserved.</p>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-slate-200 font-medium">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <span className="text-white/30">•</span>
              <Link href="/refund-policy" className="hover:text-white transition-colors">
                Refund Policy
              </Link>
              <span className="text-white/30">•</span>
              <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
                Terms & Conditions
              </Link>
            </div>

            <div className="flex items-center gap-2 text-slate-300">
              <Code2 className="w-3.5 h-3.5 text-sky-300" />
              <span>Designed &amp; Developed by</span>
              <a
                href="https://nighwantech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-extrabold text-sky-300 hover:text-sky-200 underline underline-offset-4 decoration-sky-300/50 hover:decoration-sky-200 transition-colors"
              >
                Nighwan Technology
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
