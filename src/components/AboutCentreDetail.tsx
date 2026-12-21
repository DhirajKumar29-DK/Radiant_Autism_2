"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, Building, ShieldCheck, HeartHandshake } from "lucide-react";
import ScrollReveal from "@/common/ScrollReveal";

interface AboutDetailData {
  badgeText: string;
  imageBadge?: string;
  title: string;
  description1: string;
  description2?: string;
  centerImage: string;
  highlights: string[];
  facilityHeading: string;
  facilityDesc: string;
  facilityImage: string;
  facilityPoints: string[];
}

import {
  DEFAULT_ABOUT_BADGE,
  DEFAULT_ABOUT_IMAGE_BADGE,
  DEFAULT_ABOUT_TITLE,
  DEFAULT_ABOUT_DESCRIPTION_1,
  DEFAULT_ABOUT_IMAGE,
  DEFAULT_ABOUT_HIGHLIGHTS,
} from "@/lib/about-defaults";

const DEFAULT_DETAIL: AboutDetailData = {
  badgeText: DEFAULT_ABOUT_BADGE,
  imageBadge: DEFAULT_ABOUT_IMAGE_BADGE,
  title: DEFAULT_ABOUT_TITLE,
  description1: DEFAULT_ABOUT_DESCRIPTION_1,
  centerImage: DEFAULT_ABOUT_IMAGE,
  highlights: DEFAULT_ABOUT_HIGHLIGHTS,
  facilityHeading: "A Modern, Sensory-Rich Clinical Environment",
  facilityDesc:
    "Our center features custom sensory play and movement areas, private one-on-one learning rooms, gross motor play zones, and comfortable family areas designed for safety, focus, and warmth.",
  facilityImage: "/gallery_sensory_gym.jpg",
  facilityPoints: [
    "A dedicated space where children can explore movement, develop coordination, and enjoy active play.",
    "A dedicated life skills area to practice real-world daily routines (self-care, dressing, and structured tasks).",
    "Sensory integration rooms equipped with swings, foam pits, and sensory regulation tools.",
    "Quiet one-on-one learning rooms designed for focused ABA and speech-language sessions.",
  ],
};

export default function AboutCentreDetail({ initialData }: { initialData?: Partial<AboutDetailData> }) {
  const [detail, setDetail] = useState<AboutDetailData>(() => ({
    ...DEFAULT_DETAIL,
    ...(initialData || {}),
  }));

  useEffect(() => {
    let isMounted = true;
    const fetchAboutData = async () => {
      try {
        const res = await fetch("/api/about", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.about && isMounted) {
            // Parse Facility Points
            let points = DEFAULT_DETAIL.facilityPoints;
            if (data.about.facilityPointsJson) {
              try {
                const parsed = JSON.parse(data.about.facilityPointsJson);
                if (Array.isArray(parsed) && parsed.length > 0) {
                  points = parsed;
                }
              } catch (e) {
                console.error("Error parsing facility points:", e);
              }
            }

            // Parse Clinical Highlights Bullets
            let highlights = DEFAULT_DETAIL.highlights;
            if (data.about.highlightsJson) {
              try {
                const parsedH = JSON.parse(data.about.highlightsJson);
                if (Array.isArray(parsedH) && parsedH.length > 0) {
                  highlights = parsedH;
                }
              } catch (e) {
                console.error("Error parsing highlightsJson:", e);
              }
            }

            setDetail({
              badgeText: data.about.badgeText || DEFAULT_DETAIL.badgeText,
              imageBadge: data.about.imageBadge || DEFAULT_DETAIL.imageBadge,
              title: data.about.title || DEFAULT_DETAIL.title,
              description1: data.about.description1 || DEFAULT_DETAIL.description1,
              description2: data.about.description2,
              centerImage: data.about.centerImage || DEFAULT_DETAIL.centerImage,
              highlights: highlights,
              facilityHeading: data.about.facilityHeading || DEFAULT_DETAIL.facilityHeading,
              facilityDesc: data.about.facilityDesc || DEFAULT_DETAIL.facilityDesc,
              facilityImage: data.about.facilityImage || DEFAULT_DETAIL.facilityImage,
              facilityPoints: points,
            });
          }
        }
      } catch (err) {
        console.error("Failed to fetch about detail:", err);
      }
    };
    fetchAboutData();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="py-10 md:py-14 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 md:space-y-16 relative z-10">
        {/* Row 1: Image Left + Text Right (Overview & Mission) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <ScrollReveal direction="right">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 group">
                <div className="aspect-4/3 w-full overflow-hidden">
                  <img
                    src={detail.centerImage || "/about_center_photo.jpg"}
                    alt="Radiant Autism Center clinicians and children in play-based learning"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                {/* Floating Badge */}
                <div className="absolute top-4 left-4 bg-slate-900/85 backdrop-blur-md border border-white/20 text-white px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-md flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                  <span>{detail.imageBadge || "OAP Covered Services"}</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <ScrollReveal direction="left">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#233F8C]/10 text-[#233F8C] border border-[#233F8C]/25 text-xs font-black tracking-wide">
                  <Building className="w-4 h-4 text-[#233F8C]" />
                  <span>{detail.badgeText || "About Radiant Autism Center"}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-[31px] xl:text-[34px] font-black text-slate-900 tracking-tight leading-[1.15]">
                  {detail.title}
                </h2>

                {/* DESCRIPTION WITH EXACT LINE BREAKS AND PARAGRAPH SPACING */}
                <div className="text-slate-800 text-base sm:text-[17px] leading-[1.7] font-medium whitespace-pre-line space-y-3">
                  {detail.description1}
                </div>

                {detail.description2 && (
                  <div className="text-slate-800 text-base sm:text-[17px] leading-[1.7] font-medium whitespace-pre-line">
                    {detail.description2}
                  </div>
                )}

                {/* DYNAMIC CLINICAL HIGHLIGHTS BULLETS (SAME AS ADMIN & HOMEPAGE) */}
                {detail.highlights && detail.highlights.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                    {detail.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3 rounded-2xl bg-white border border-slate-200/80 shadow-xs"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#233F8C] shrink-0 mt-0.5" />
                        <span className="text-xs font-bold text-slate-800">{item}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Row 2: Centered Header + Points Left & Image Right (Our Purpose-Built Facility & Spaces) */}
        <div className="space-y-10">
          <ScrollReveal direction="up">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#233F8C]/10 text-[#233F8C] border border-[#233F8C]/25 text-xs font-black tracking-wide">
                <HeartHandshake className="w-4 h-4 text-[#233F8C]" />
                <span>{detail.facilityHeading ? "Facility Highlights" : "Designed for Learning & Comfort"}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[31px] xl:text-[34px] font-black text-slate-900 tracking-tight leading-[1.15]">
                {detail.facilityHeading || "Our Purpose-Built Facility & Spaces"}
              </h2>

              <div className="text-slate-800 text-base sm:text-[17px] leading-[1.7] font-medium whitespace-pre-line">
                {detail.facilityDesc}
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: All Facility Points */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <ScrollReveal direction="right" delay={100}>
                <div className="space-y-3">
                  {detail.facilityPoints.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-2xs"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#233F8C] shrink-0 mt-0.5" />
                      <span className="text-slate-800 text-sm font-bold leading-normal">{item}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Facility Image */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <ScrollReveal direction="left" delay={100}>
                <div className="w-full max-w-[600px] mx-auto lg:ml-auto relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-slate-100 group">
                  <div className="aspect-video w-full overflow-hidden">
                    <img
                      src={detail.facilityImage || "/gallery_sensory_gym.jpg"}
                      alt="Sensory gym equipment and play facility"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute top-3.5 left-3.5 bg-slate-900/85 backdrop-blur-md border border-white/20 text-white px-3 py-1 rounded-full text-xs font-extrabold shadow-md flex items-center gap-2">
                    <Building className="w-3.5 h-3.5 text-blue-400" />
                    <span>Sensory Gym & Play Space</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
