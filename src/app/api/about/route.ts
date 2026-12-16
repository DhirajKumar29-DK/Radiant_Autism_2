import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

import {
  DEFAULT_ABOUT_HIGHLIGHTS,
  DEFAULT_ABOUT_TITLE,
  DEFAULT_ABOUT_DESCRIPTION_1,
  DEFAULT_CLINICAL_PILLARS,
} from "@/lib/about-defaults";

export async function GET() {
  try {
    let about = await prisma.aboutSection.findFirst();

    if (!about) {
      about = await prisma.aboutSection.create({
        data: {
          badgeText: "ABOUT RADIANT AUTISM CENTER",
          title: DEFAULT_ABOUT_TITLE,
          description1: DEFAULT_ABOUT_DESCRIPTION_1,
          centerImage: "/about_center_photo.jpg",
          highlightsJson: JSON.stringify(DEFAULT_ABOUT_HIGHLIGHTS),
          facilityHeading: "Modern Sensory-Rich Clinical Environment",
          facilityDesc:
            "Our clinic features custom sensory gyms, private 1:1 intervention suites, gross-motor play zones, and dedicated spaces designed for safety, focus, and warmth.",
          facilityImage: "/gallery_sensory_gym.jpg",
          facilityPointsJson: JSON.stringify([
            "On-site large gymnasium area for gross motor skills, movement, and play.",
            "A dedicated life skills area to practice real-world daily routines (self-care, dressing, structured tasks).",
            "Sensory integration rooms equipped with swings, foam pits, and sensory regulation tools.",
            "Quiet 1:1 learning suites designed for focused ABA and Speech-Language sessions.",
          ]),
          pillarsJson: JSON.stringify(DEFAULT_CLINICAL_PILLARS),
        },
      });
    }

    return NextResponse.json(
      { success: true, about },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }
    );
  } catch (error: unknown) {
    console.error("Error fetching about section:", error);
    const message = error instanceof Error ? error.message : "Internal Server Error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
