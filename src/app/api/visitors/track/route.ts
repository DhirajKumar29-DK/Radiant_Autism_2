import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "127.0.0.1";
}

export async function POST(request: NextRequest) {
  try {
    const ipAddress = getClientIp(request).slice(0, 120);
    const userAgent = (request.headers.get("user-agent") || "").slice(0, 250) || null;

    await prisma.siteVisitor.upsert({
      where: { ipAddress },
      create: { ipAddress, userAgent, visitCount: 1 },
      update: { lastVisit: new Date(), visitCount: { increment: 1 } },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Visitor tracking error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
