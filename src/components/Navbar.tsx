"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall, ChevronRight, Phone, Mail } from "lucide-react";
import DirectEmailLink from "@/components/common/DirectEmailLink";

interface NavLink {
  name: string;
  path: string;
}

const TOP_SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://facebook.com/radiantautism",
    icon: (
      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/radiantautism",
    icon: (
      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@radiantautism",
    icon: (
      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3v6Z" />
      </svg>
    ),
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const defaultNavLinks: NavLink[] = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "Articles", path: "/blogs" },
    { name: "Contact Us", path: "/contact" },
  ];

  const [navLinks, setNavLinks] = useState<NavLink[]>(defaultNavLinks);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    const fetchNav = async () => {
      try {
        const res = await fetch("/api/admin/navigation", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data.navItems && Array.isArray(data.navItems)) {
            const visible: NavLink[] = data.navItems
              .filter((item: any) => item.isVisible !== false && (item.path || item.href))
              .map((item: any) => ({
                name: String(item.name || item.label || "Link"),
                path: String(item.path || item.href || "/"),
              }));
            setNavLinks(visible);
          }
        }
      } catch (err) {
        // Fallback to defaultNavLinks
      }
    };
    fetchNav();
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm">
      {/* Top Contact Bar (Solid #233F8C Blue) */}
      <div className="bg-[#233F8C] text-white text-[11px] sm:text-xs font-semibold border-b border-[#1a3070]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1 flex flex-wrap items-center justify-center sm:justify-between gap-x-6 gap-y-1">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <a
              href="tel:+14374108237"
              className="inline-flex items-center gap-1.5 text-white/95 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 shrink-0" />
              <span>437-410-8237</span>
            </a>

            <span className="hidden md:inline text-white/30">|</span>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5">
              <span className="inline-flex items-center gap-1.5 text-white/95 hover:text-white transition-colors">
                <Mail className="w-3 h-3 shrink-0" />
                <DirectEmailLink email="akz.can@gmail.com" className="hover:underline" />
              </span>
              <span className="text-white/45 hidden sm:inline">•</span>
              <DirectEmailLink
                email="shhameed11@gmail.com"
                className="text-white/95 hover:text-white hover:underline transition-colors"
              />
            </div>
          </div>

          {/* Social Icons: Facebook, Instagram, YouTube */}
          <div className="flex items-center gap-1.5">
            {TOP_SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="w-5 h-5 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0 group focus:outline-none">
            <img
              src="/radiant-logo.png"
              alt="Radiant Autism Center — Learn, Grow, Thrive"
              className="h-14 sm:h-[68px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link, idx) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={`${link.path}-${idx}`}
                  href={link.path}
                  prefetch={true}
                  className={`inline-block px-3 lg:px-4 py-2 text-sm lg:text-base font-black transition-all duration-200 ease-out origin-center hover:scale-[1.08] focus:outline-none focus-visible:outline-none ${isActive
                    ? "text-[#233F8C]"
                    : "text-slate-700 hover:text-[#233F8C]"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Button */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/contact"
              prefetch={true}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#233F8C] hover:bg-[#1a3070] text-white font-extrabold text-xs tracking-wider shadow-md shadow-[#233F8C]/25 hover:shadow-lg hover:shadow-[#233F8C]/35 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Get Support</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="p-2.5 rounded-xl bg-slate-100 text-slate-800 hover:text-[#233F8C] hover:bg-slate-200 focus:outline-none transition-colors border border-slate-200"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 shadow-lg px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          {navLinks.map((link, idx) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={`mobile-${link.path}-${idx}`}
                href={link.path}
                prefetch={true}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between px-4 py-3 text-base font-semibold transition-all duration-200 ease-out origin-left hover:scale-[1.03] focus:outline-none focus-visible:outline-none ${isActive
                  ? "text-[#233F8C] font-bold"
                  : "text-slate-700 hover:text-[#233F8C]"
                  }`}
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
            );
          })}
          <div className="pt-3">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#233F8C] hover:bg-[#1a3070] text-white font-bold text-center shadow-md shadow-[#233F8C]/20 transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Get Support</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
