import prisma from "@/lib/prisma";
import { SERVICES_DATA, ServiceDetail } from "@/data/servicesData";

export async function getServiceBySlug(slug: string): Promise<ServiceDetail | null> {
  // 1. Try fetching from Prisma DB
  try {
    const dbSvc = await prisma.service.findFirst({
      where: { slug },
    });

    if (dbSvc) {
      if (dbSvc.isDeleted || !dbSvc.isActive) {
        return null;
      }
      let overviewParagraphs: string[] = [];
      let overviewBadge = "About Program";
      let overviewHeading = dbSvc.title;
      let overviewHighlightsTitle = "Core Program Highlights";

      try {
        if (dbSvc.overviewParagraphs) {
          const parsed = JSON.parse(dbSvc.overviewParagraphs);
          if (Array.isArray(parsed)) {
            overviewParagraphs = parsed;
          } else if (parsed && typeof parsed === "object") {
            if (Array.isArray(parsed.paragraphs)) {
              overviewParagraphs = parsed.paragraphs;
            }
            if (
              parsed.badge &&
              parsed.badge !== "Clinical Overview" &&
              parsed.badge !== "Program Overview"
            ) {
              overviewBadge = parsed.badge;
            }
            if (
              parsed.heading &&
              parsed.heading !== "Understanding Our Approach to This Therapy" &&
              parsed.heading !== `About ${dbSvc.title}`
            ) {
              overviewHeading = parsed.heading;
            }
            if (parsed.highlightsTitle) overviewHighlightsTitle = parsed.highlightsTitle;
          } else {
            overviewParagraphs = [dbSvc.overviewParagraphs];
          }
        }
      } catch {
        overviewParagraphs = dbSvc.overviewParagraphs ? [dbSvc.overviewParagraphs] : [];
      }

      let features: string[] = [];
      try {
        if (dbSvc.features) {
          const parsed = JSON.parse(dbSvc.features);
          features = Array.isArray(parsed) ? parsed : [];
        }
      } catch {
        features = [];
      }

      let whoNeedsThis = {
        subtitle: `Key areas supported through ${dbSvc.title}:`,
        signs: [
          "Individualized support tailored to each client's abilities",
          "Developing functional communication and social skills",
          "Building practical independence in daily living routines",
        ],
      };
      try {
        if (dbSvc.whoNeedsThis) {
          whoNeedsThis = JSON.parse(dbSvc.whoNeedsThis);
        }
      } catch {}

      let keyBenefits = [
        {
          title: "Client-Centered Growth",
          description: "Evidence-based support tailored to each client's individual goals and abilities.",
        },
        {
          title: "Registered Clinical Supervision",
          description: "Supervised by certified behavioral therapists and clinicians.",
        },
      ];
      try {
        if (dbSvc.keyBenefits) {
          keyBenefits = JSON.parse(dbSvc.keyBenefits);
        }
      } catch {}

      let clinicalProcess: { stepNumber: string; title: string; description: string }[] = [];
      try {
        if ((dbSvc as any).clinicalProcess) {
          clinicalProcess = JSON.parse((dbSvc as any).clinicalProcess);
        }
      } catch {}

      let faqs: { question: string; answer: string }[] = [];
      try {
        if (dbSvc.faqs) {
          faqs = JSON.parse(dbSvc.faqs);
        }
      } catch {}

      const fallback = SERVICES_DATA[slug] || null;

      return {
        id: dbSvc.slug,
        title: dbSvc.title,
        tagline: dbSvc.tagline || fallback?.tagline || "",
        badge: dbSvc.badge || fallback?.badge || "Clinical Care",
        badgeBg: dbSvc.badgeBg || fallback?.badgeBg || "bg-blue-600",
        iconBg: dbSvc.iconBg || fallback?.iconBg || "bg-blue-600",
        bulletColor: dbSvc.bulletColor || fallback?.bulletColor || "text-blue-600",
        iconName: (dbSvc.iconName as any) || fallback?.iconName || "Brain",
        image: dbSvc.image || fallback?.image || "/hero_child_therapy.jpg",
        heroImage: dbSvc.image || fallback?.heroImage || "/hero_child_therapy.jpg",
        shortDescription: dbSvc.shortDescription || fallback?.shortDescription || dbSvc.tagline || "",
        overviewBadge: overviewBadge || fallback?.overviewBadge || "About Program",
        overviewHeading: overviewHeading || fallback?.overviewHeading || dbSvc.title,
        overviewHighlightsTitle: overviewHighlightsTitle || fallback?.overviewHighlightsTitle || "Core Program Highlights",
        overviewParagraphs:
          overviewParagraphs.length > 0
            ? overviewParagraphs
            : (fallback?.overviewParagraphs || [dbSvc.shortDescription || ""]),
        ageGroup: dbSvc.ageGroup || fallback?.ageGroup || "All Ages",
        sessionFormat: dbSvc.sessionFormat || fallback?.sessionFormat || "1:1 Focused Sessions",
        duration: dbSvc.duration || fallback?.duration || "45–60 Minutes per session",
        clinicalLead: dbSvc.clinicalLead || fallback?.clinicalLead || "Registered Clinical Team",
        features: features.length > 0 ? features : (fallback?.features || ["Individualized Care Plan", "Clinical Supervision"]),
        whoNeedsThis: (whoNeedsThis?.signs && whoNeedsThis.signs.length > 0) ? whoNeedsThis : (fallback?.whoNeedsThis || whoNeedsThis),
        keyBenefits: (keyBenefits && keyBenefits.length > 0) ? keyBenefits : (fallback?.keyBenefits || keyBenefits),
        clinicalProcess:
          clinicalProcess && clinicalProcess.length > 0
            ? clinicalProcess
            : fallback?.clinicalProcess || [
          {
            stepNumber: "01",
            title: "Intake & Clinical Assessment",
            description: "Thorough developmental baseline evaluation by our clinical team.",
          },
          {
            stepNumber: "02",
            title: "Individualized Goal Setting",
            description: "Targeting socially significant milestones customized for your child.",
          },
          {
            stepNumber: "03",
            title: "Ongoing Support & Goal Tracking",
            description: "Consistent sessions, collaboration with providers as needed, and program refinement.",
          },
          {
            stepNumber: "04",
            title: "Outcome Review & Graduation",
            description: "Systematic review of developmental achievements and next step planning.",
          },
        ],
        faqs: (faqs && faqs.length > 0) ? faqs : (fallback?.faqs || []),
      };
    }
  } catch (err) {
    console.error("Error reading service from database:", err);
  }

  // 2. Fallback to static SERVICES_DATA
  return SERVICES_DATA[slug] || null;
}

export async function getAllActiveServices() {
  try {
    const dbServices = await prisma.service.findMany({
      where: { isActive: true },
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    });

    if (dbServices.length > 0) {
      return dbServices.map((svc) => {
        let features: string[] = [];
        try {
          if (svc.features) {
            const parsed = JSON.parse(svc.features);
            features = Array.isArray(parsed) ? parsed : [];
          }
        } catch {
          features = [];
        }

        return {
          id: svc.slug,
          title: svc.title,
          badge: svc.badge || "Clinical Care",
          badgeBg: svc.badgeBg || "bg-blue-600",
          iconBg: svc.iconBg || "bg-blue-600",
          bulletColor: svc.bulletColor || "text-blue-600",
          iconName: svc.iconName || "Brain",
          image: svc.image || "/hero_child_therapy.jpg",
          imgAlt: svc.title,
          description: svc.shortDescription || svc.tagline || "",
          features:
            features.length > 0
              ? features
              : ["RBA Supervised Care", "Individualized Goals", "Developmental Support"],
        };
      });
    }
  } catch (err) {
    console.error("Error fetching active services from DB:", err);
  }

  // Fallback to static services
  return null;
}
