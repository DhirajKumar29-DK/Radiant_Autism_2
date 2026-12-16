"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // If navigating to Admin panel routes or Login auth page, hide public Navbar and Footer
  const isDashboardOrAuth = pathname?.startsWith("/admin") || pathname === "/login";

  useEffect(() => {
    if (isDashboardOrAuth) return;
    try {
      if (sessionStorage.getItem("radiant_visitor_tracked")) return;
      sessionStorage.setItem("radiant_visitor_tracked", "1");
    } catch {}
    fetch("/api/visitors/track", { method: "POST" }).catch(() => {});
  }, [isDashboardOrAuth]);

  if (isDashboardOrAuth) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
