import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Brain,
  MessageCircle,
  Activity,
  Smile,
  Compass,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Users,
  Clock,
  Award,
  ChevronRight,
  HelpCircle,
  ArrowLeft,
  LucideIcon
} from "lucide-react";
import { SERVICES_DATA, ServiceDetail } from "@/data/servicesData";
import { getServiceBySlug } from "@/lib/services";
import ScrollReveal from "@/common/ScrollReveal";
import SectionHeading from "@/common/SectionHeading";

export const revalidate = 60;

export async function generateStaticParams() {
  return Object.keys(SERVICES_DATA).map((id) => ({ id }));
}

interface ServicePageProps {
  params: Promise<{ id: string }> | { id: string } | any;
}

const iconMap: Record<string, LucideIcon> = {
  Brain,
  MessageCircle,
  Activity,
  Smile,
  Compass,
  ShieldCheck,
};

export async function generateMetadata({ params }: ServicePageProps) {
  const resolvedParams = await Promise.resolve(params);
  const id = resolvedParams?.id || "";
  const service = await getServiceBySlug(id);
  if (!service) return { title: "Service Not Found - Radiant Autism Center" };

  return {
    title: `${service.title} | Radiant Autism Center`,
    description: service.shortDescription,
    alternates: {
      canonical: `/services/${service.id}`,
    },
    openGraph: {
      title: `${service.title} | Radiant Autism Center`,
      description: service.shortDescription,
      url: `/services/${service.id}`,
      images: [
        {
          url: service.heroImage || service.image,
          alt: service.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Radiant Autism Center`,
      description: service.shortDescription,
      images: [service.heroImage || service.image],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const resolvedParams = await Promise.resolve(params);
  const id = resolvedParams?.id || "";
  const service = await getServiceBySlug(id);

  if (!service) {
    notFound();
  }

  const IconComponent: LucideIcon = iconMap[service.iconName] || Brain;

  // Get other services for bottom recommendation grid
  const otherServices = Object.values(SERVICES_DATA).filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      {/* 1. Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200/80 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs sm:text-sm text-slate-600 font-medium">
          <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <Link href="/services" className="hover:text-[#233F8C] transition-colors">Services</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="font-bold text-slate-900 truncate">{service.title}</span>
          </div>

          <Link
            href="/services"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#233F8C] hover:text-[#1a3070] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Services</span>
          </Link>
        </div>
      </div>

      {/* 2. Hero Header Section */}
      <section className="relative bg-slate-50 border-b border-slate-200/80 py-10 md:py-14 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <ScrollReveal direction="up">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#233F8C]/10 border border-[#233F8C]/25 text-[#233F8C] text-xs font-black tracking-wide shadow-xs">
                  <IconComponent className="w-4 h-4" />
                  <span>{service.badge}</span>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={100}>
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.12]">
                  {service.title}
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={150}>
                <p className="text-sm sm:text-base lg:text-lg text-slate-700 font-medium leading-[1.65]">
                  {service.tagline}
                </p>
              </ScrollReveal>

              {/* Quick Info Grid */}
              <ScrollReveal direction="up" delay={200}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-white/95 backdrop-blur-xs p-4 rounded-2xl border border-[#233F8C]/20 shadow-xs hover:border-[#233F8C]/50 hover:shadow-md transition-all flex items-start gap-3.5 group">
                    <div className="p-2.5 rounded-xl bg-[#233F8C]/10 text-[#233F8C] shrink-0 group-hover:scale-105 transition-transform">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-extrabold uppercase text-slate-500 tracking-wider block">Target Age Group</span>
                      <span className="text-sm font-black text-slate-900">{service.ageGroup}</span>
                    </div>
                  </div>

                  <div className="bg-white/95 backdrop-blur-xs p-4 rounded-2xl border border-teal-100/90 shadow-xs hover:border-teal-300 hover:shadow-md transition-all flex items-start gap-3.5 group">
                    <div className="p-2.5 rounded-xl bg-teal-50 text-teal-600 shrink-0 group-hover:scale-105 transition-transform">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-extrabold uppercase text-slate-500 tracking-wider block">Session Format</span>
                      <span className="text-sm font-black text-slate-900">{service.sessionFormat}</span>
                    </div>
                  </div>

                  <div className="bg-white/95 backdrop-blur-xs p-4 rounded-2xl border border-indigo-100/90 shadow-xs hover:border-indigo-300 hover:shadow-md transition-all flex items-start gap-3.5 group">
                    <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 shrink-0 group-hover:scale-105 transition-transform">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-extrabold uppercase text-slate-500 tracking-wider block">Clinical Supervision</span>
                      <span className="text-sm font-black text-slate-900">{service.clinicalLead}</span>
                    </div>
                  </div>

                  <div className="bg-white/95 backdrop-blur-xs p-4 rounded-2xl border border-purple-100/90 shadow-xs hover:border-purple-300 hover:shadow-md transition-all flex items-start gap-3.5 group">
                    <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 shrink-0 group-hover:scale-105 transition-transform">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-extrabold uppercase text-slate-500 tracking-wider block">Recommended Frequency</span>
                      <span className="text-sm font-black text-slate-900">{service.duration}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Action Buttons */}
              <ScrollReveal direction="up" delay={250}>
                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#233F8C] hover:bg-[#1a3070] text-white font-extrabold text-sm shadow-lg shadow-[#233F8C]/25 transition-all group"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book an Appointment</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5">
              <ScrollReveal direction="up" delay={150}>
                <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-slate-900 aspect-4/3 sm:aspect-16/10 lg:aspect-4/3 group">
                  <img
                    src={service.heroImage}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 animate-kenburns group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  {/* Floating Badge on Service Photo (Dynamic from Admin Category Badge) */}
                  {service.badge && (
                    <div className="absolute top-4 left-4 bg-slate-900/85 backdrop-blur-md border border-white/20 text-white px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-md flex items-center gap-2 z-10">
                      <ShieldCheck className="w-4 h-4 text-blue-400" />
                      <span>{service.badge}</span>
                    </div>
                  )}
                  <div className="absolute bottom-5 left-6 right-6 text-white">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-white/95 drop-shadow-xs">Radiant Autism Center</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Detailed Overview & Who Needs This */}
      <section className="py-8 md:py-12 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Multi-paragraph clinical overview */}
            <div className="lg:col-span-7 space-y-6">
              <ScrollReveal direction="up">
                <SectionHeading
                  badgeText={
                    service.overviewBadge &&
                    service.overviewBadge !== "Clinical Overview" &&
                    service.overviewBadge !== "Program Overview"
                      ? service.overviewBadge
                      : "About Program"
                  }
                  badgeVariant="blue"
                  title={
                    service.overviewHeading &&
                    service.overviewHeading !== "Understanding Our Approach to This Therapy" &&
                    service.overviewHeading !== `About ${service.title}`
                      ? service.overviewHeading
                      : service.title
                  }
                  titleClassName="text-2xl sm:text-3xl lg:text-[34px]"
                  className="mb-4! sm:mb-6!"
                  align="left"
                />
              </ScrollReveal>

              <ScrollReveal direction="up" delay={100}>
                <div className="space-y-5 text-slate-800 text-base sm:text-[17px] font-medium leading-[1.7]">
                  {service.overviewParagraphs.map((para, idx) => (
                    <p key={idx} className="leading-[1.7]">
                      {para}
                    </p>
                  ))}
                </div>
              </ScrollReveal>

              {/* Core Features Bullets */}
              {service.features && service.features.length > 0 && (
                <ScrollReveal direction="up" delay={200}>
                  <div className="pt-6 border-t border-slate-100">
                    <h3 className="text-sm font-black text-slate-600 tracking-wide mb-4">
                      {service.overviewHighlightsTitle || "Core Program Highlights"}
                    </h3>
                    <div
                      className={`grid grid-cols-1 ${service.features.length === 1
                        ? "sm:grid-cols-1 max-w-sm"
                        : service.features.length === 2
                          ? "sm:grid-cols-2"
                          : service.features.length >= 4
                            ? "sm:grid-cols-2 lg:grid-cols-4"
                            : "sm:grid-cols-3"
                        } gap-3`}
                    >
                      {service.features.map((feat, fIdx) => (
                        <div key={fIdx} className="bg-[#233F8C]/5 border border-[#233F8C]/20 rounded-2xl p-4 text-center shadow-2xs hover:border-[#233F8C]/50 hover:shadow-xs transition-all">
                          <CheckCircle2 className="w-5 h-5 text-[#233F8C] mx-auto mb-2" />
                          <span className="text-xs font-black text-slate-900 block">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              )}
            </div>

            {/* Right: Who Needs This Checklist Box */}
            <div className="lg:col-span-5">
              <ScrollReveal direction="up" delay={150}>
                <div className="bg-gradient-to-b from-[#faf6ee] to-[#fffbf2] rounded-3xl p-7 sm:p-8 border-2 border-amber-300/70 shadow-lg shadow-amber-900/5 space-y-6 sticky top-32">
                  <div className="space-y-2">
                    <span className="px-3.5 py-1 rounded-full text-xs font-extrabold bg-amber-200 text-amber-950 uppercase tracking-wider shadow-2xs">
                      {service.id === "aba-therapy"
                        ? "OUR ABA THERAPY APPROACH"
                        : service.id === "speech-therapy"
                          ? "OUR SPEECH THERAPY APPROACH"
                          : service.id === "occupational-therapy"
                            ? "OUR OCCUPATIONAL THERAPY APPROACH"
                            : service.id === "life-skills"
                              ? "OUR LIFE SKILLS APPROACH"
                              : "OUR PROGRAM APPROACH"}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                      Some of the Areas Covered
                    </h3>
                    <p className="text-xs text-slate-600 font-medium">
                      {service.whoNeedsThis.subtitle}
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    {service.whoNeedsThis.signs.map((sign, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-3 bg-white/95 p-3.5 rounded-2xl border border-amber-200/80 shadow-2xs hover:border-amber-300 transition-colors">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">{sign}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/contact"
                      className="w-full py-3.5 px-4 rounded-2xl bg-[#233F8C] hover:bg-[#1a3070] text-white font-extrabold text-xs text-center shadow-lg transition-all flex items-center justify-center gap-2 group"
                    >
                      <span>Book a Consultation</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 4-Step Clinical Process */}
      <section className="py-8 md:py-12 bg-gradient-to-b from-white via-blue-50/25 to-white border-t border-slate-200/80 relative overflow-hidden">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal direction="up">
            <SectionHeading
              badgeText="Our Process"
              badgeVariant="blue"
              title="Our Step-By-Step Process"
              subtitle="A structured, transparent clinical roadmap from initial diagnostic intake to independent milestone mastery."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {service.clinicalProcess.map((proc, idx) => (
              <ScrollReveal key={idx} delay={idx * 120} direction="up">
                <div className="bg-white rounded-3xl p-7 border-2 border-[#233F8C]/20 shadow-xs hover:shadow-xl hover:shadow-[#233F8C]/10 hover:border-[#233F8C] hover:ring-1 hover:ring-[#233F8C] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between h-full relative group">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-black text-[#233F8C] group-hover:scale-105 transition-transform">
                        {proc.stepNumber}
                      </span>
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#233F8C]/10 text-[#233F8C] border border-[#233F8C]/25">
                        Step {idx + 1}
                      </span>
                    </div>
                    <h3 className="text-base font-black text-slate-900 leading-snug group-hover:text-[#233F8C] transition-colors">
                      {proc.title}
                    </h3>
                    <p className="text-slate-700 text-[13px] font-medium leading-relaxed">
                      {proc.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bottom Call-To-Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8 md:my-10">
        <ScrollReveal direction="up">
          <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl border border-blue-900/40">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl space-y-6">
              <span className="px-3.5 py-1 rounded-full text-xs font-extrabold bg-[#233F8C] text-white border border-white/25 uppercase tracking-wider shadow-sm">
                Start Your Child's Journey
              </span>
              <h2 className="text-3xl sm:text-4xl font-black leading-tight">
                Ready to Give Your Child the Support They Deserve?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Contact our clinical team today to schedule an initial baseline assessment or speak directly with certified specialists at Radiant Autism Center.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="px-7 py-3.5 rounded-2xl bg-[#233F8C] hover:bg-[#1a3070] text-white font-extrabold text-sm shadow-lg shadow-[#233F8C]/30 transition-all flex items-center gap-2 group"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book an Appointment</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 6. Other Related Services */}
      <section className="py-8 md:py-12 bg-gradient-to-b from-slate-50/80 to-slate-100/50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">Explore Other Therapy Services</h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Comprehensive clinical programs personalized for developmental milestones.</p>
            </div>
            <Link href="/services" className="text-xs font-extrabold text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1 group">
              <span>View All Services</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                href={`/services/${other.id}`}
                className="bg-white rounded-2xl p-6 border-2 border-slate-200/90 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-300 group shadow-xs flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <span className="text-[10px] font-black bg-blue-50 text-blue-700 border border-blue-200/80 px-2.5 py-1 rounded-full">
                    {other.badge}
                  </span>
                  <h4 className="text-base font-black text-slate-900 group-hover:text-blue-600 transition-colors pt-1">
                    {other.title}
                  </h4>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {other.shortDescription}
                  </p>
                </div>
                <div className="pt-4 flex items-center gap-1 text-xs font-bold text-blue-600 group-hover:text-blue-700">
                  <span>Explore Detail</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
