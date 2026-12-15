import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { isDbConfigured } from "@/lib/db";
import { getSessionUserId } from "@/lib/auth/session";
import { createContentItem } from "@/lib/content/db";
import type { Enquiry } from "@/lib/admin/types";
import { isCalendarDate } from "@/lib/packageDates";

/** Optional lead-origin text: trimmed, capped, and dropped when empty. */
const short = (value: unknown, max: number) => (typeof value === "string" && value.trim() ? value.trim().slice(0, max) : undefined);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  if (!isDbConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Enquiries are temporarily unavailable." },
      { status: 503 }
    );
  }
  const body = (await request.json().catch(() => null)) as Partial<Enquiry> | null;
  const name = (body?.name || "").trim();
  const email = (body?.email || "").trim().toLowerCase();
  const phone = (body?.phone || "").trim();
  const message = (body?.message || "").trim();
  // The package enquiry forms also ask for a departure date and package.
  const asksForPackage = body?.source === "packages-page" || body?.source === "package-detail";
  const departureDate = isCalendarDate(body?.departureDate) ? body.departureDate : "";
  if (asksForPackage && (!departureDate || !(body?.destination || "").trim())) {
    return NextResponse.json(
      { ok: false, error: "Please choose a departure date and package." },
      { status: 400 }
    );
  }
  if (name.length < 2 || !EMAIL_RE.test(email) || phone.length < 6 || message.length < 3) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid name, email, phone number, and message." },
      { status: 400 }
    );
  }

  const userId = await getSessionUserId();
  const enquiry = {
    id: crypto.randomUUID(),
    name,
    email,
    phone,
    destination: (body?.destination || "").trim(),
    travelMonth: (body?.travelMonth || "").trim(),
    departureDate,
    guests: (body?.guests || "").trim(),
    subject: (body?.subject || "").trim(),
    message: message.slice(0, 8000),
    page: short(body?.page, 120),
    cameFrom: short(body?.cameFrom, 80),
    campaign: short(body?.campaign, 120),
    landingPage: short(body?.landingPage, 200),
    source:
      body?.source === "contact-page" ||
      body?.source === "mice-page" ||
      body?.source === "welcome-popup" ||
      body?.source === "packages-page" ||
      body?.source === "package-detail"
        ? body.source
        : "enquiry-modal",
    status: "new" as const,
    createdAt: new Date().toISOString(),
    userId,
  };

  try {
    await createContentItem("enquiries", enquiry);
    return NextResponse.json({ ok: true, enquiry: { id: enquiry.id } }, { status: 201 });
  } catch (error) {
    console.error("create enquiry error:", error);
    return NextResponse.json({ ok: false, error: "Could not submit your enquiry." }, { status: 500 });
  }
}
