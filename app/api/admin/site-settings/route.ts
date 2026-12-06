import { revalidateEntireSite } from "@/lib/revalidate-site";
import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi, revalidateAllStorefront, toInputJson } from "@/lib/admin-api";
import { recordAdminActivity } from "@/lib/admin-log";
import { prisma } from "@/lib/prisma";
import { DEFAULT_HOMEPAGE_CONFIG, DEFAULT_WEBSITE_CONTENT } from "@/lib/site-defaults";
import { getSiteSettings } from "@/lib/site-db";
import { cleanupUnreferencedUploads } from "@/lib/upload-cleanup";

const bannerSchema = z.object({
  id: z.string().trim().min(1),
  title: z.string().trim().min(1).max(160),
  subtitle: z.string().trim().max(300).optional().default(""),
  image: z.string().trim().min(1),
  ctaLabel: z.string().trim().min(1).max(60),
  ctaHref: z.string().trim().min(1).max(200),
  isActive: z.boolean().default(true),
});

const marqueeDestinationSchema = z.object({
  name: z.string().trim().min(1).max(80),
  state: z.string().trim().min(1).max(100),
  slug: z.string().trim().min(1).max(80),
  defaultPackageSlug: z.string().trim().max(120).optional().default(""),
});

const homepagePatchSchema = z
  .object({
    heroPill: z.string().trim().min(1).max(120).optional(),
    heroTitle: z.string().trim().min(3).max(200).optional(),
    heroSubtitle: z.string().trim().min(5).max(600).optional(),
    heroImage: z.string().trim().min(1).max(400).optional(),
    heroCtaPrimaryLabel: z.string().trim().min(1).max(60).optional(),
    heroCtaPrimaryHref: z.string().trim().min(1).max(200).optional(),
    heroCtaSecondaryLabel: z.string().trim().min(1).max(60).optional(),
    announcementEnabled: z.boolean().optional(),
    announcementText: z.string().trim().max(260).optional(),
    announcementHref: z.string().trim().max(200).optional(),
    banners: z.array(bannerSchema).max(30).optional(),
    marqueeDestinations: z.array(marqueeDestinationSchema).max(50).optional(),
    sections: z.array(z.any()).max(30).optional(),
  })
  .optional();

const siteSettingsPatchSchema = z.object({
  businessName: z.string().trim().min(2).max(120).optional(),
  tagline: z.string().trim().min(2).max(160).optional(),
  whatsappNumber: z.string().trim().min(8).max(20).optional(),
  phoneDisplay: z.string().trim().min(6).max(32).optional(),
  contactEmail: z.string().trim().email().max(160).optional(),
  address: z.string().trim().min(5).max(300).optional(),
  workingHours: z.string().trim().min(2).max(120).optional(),
  instagramUrl: z.string().trim().max(300).optional(),
  facebookUrl: z.string().trim().max(300).optional(),
  youtubeUrl: z.string().trim().max(300).optional(),
  defaultEnquiryMessage: z.string().trim().max(600).optional(),
  packageEnquiryTemplate: z.string().trim().max(1200).optional(),
  footerDescription: z.string().trim().max(600).optional(),
  copyrightText: z.string().trim().max(240).optional(),
  homepageConfig: homepagePatchSchema,
  websiteContent: z.any().optional(),
});

export async function GET(req: Request) {
  const auth = await requireAdminApi(req);
  if (!auth.ok) return auth.response;

  const settings = await getSiteSettings();
  return NextResponse.json({ ok: true, settings });
}

export async function PATCH(req: Request) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) return auth.response;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = siteSettingsPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || "Invalid site settings input",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const existing = await prisma.siteSettings.findUnique({
    where: { id: "default" },
  });

  const existingHomepage =
    existing?.homepageConfig && typeof existing.homepageConfig === "object"
      ? (existing.homepageConfig as Record<string, unknown>)
      : {};

  const mergedHomepage = d.homepageConfig
    ? {
        ...DEFAULT_HOMEPAGE_CONFIG,
        ...existingHomepage,
        ...d.homepageConfig,
      }
    : existing?.homepageConfig ?? DEFAULT_HOMEPAGE_CONFIG;

  const existingContent =
    existing?.websiteContent && typeof existing.websiteContent === "object"
      ? (existing.websiteContent as Record<string, unknown>)
      : {};

  const mergedContent = d.websiteContent
    ? {
        ...DEFAULT_WEBSITE_CONTENT,
        ...existingContent,
        ...d.websiteContent,
      }
    : existing?.websiteContent ?? DEFAULT_WEBSITE_CONTENT;

  const waDigits = d.whatsappNumber
    ? d.whatsappNumber.replace(/\D/g, "")
    : undefined;

  if (waDigits !== undefined && waDigits.length < 10) {
    return NextResponse.json(
      { error: "WhatsApp number must include at least 10 digits." },
      { status: 400 }
    );
  }

  const oldHero =
    typeof existingHomepage.heroImage === "string"
      ? existingHomepage.heroImage
      : null;

  await prisma.siteSettings.upsert({
    where: { id: "default" },
    create: {
      id: "default",
      businessName: d.businessName || "VG Holidays",
      tagline: d.tagline || "Journeys Across India",
      whatsappNumber: waDigits || "918870382989",
      phoneDisplay: d.phoneDisplay || "+91 88703 82989",
      contactEmail: d.contactEmail || "vgholidays579@gmail.com",
      address:
        d.address ||
        "Ground Floor, 9/348/123, SK Complex, Pachapalayam Road, Siruvani Nagar, Near Bus Stop, Pachapalayam, Coimbatore, Tamil Nadu 641010",
      workingHours: d.workingHours || "Mon - Sat: 9:00 AM - 8:00 PM IST",
      instagramUrl: d.instagramUrl ?? "https://instagram.com",
      facebookUrl: d.facebookUrl ?? "https://facebook.com",
      youtubeUrl: d.youtubeUrl ?? "",
      defaultEnquiryMessage:
        d.defaultEnquiryMessage ||
        "Hello VG Holidays! I would like help planning a custom India holiday package.",
      packageEnquiryTemplate:
        d.packageEnquiryTemplate ||
        "Hello, I am interested in the [Package Name] package.",
      footerDescription:
        d.footerDescription ||
        "Premium Indian travel agency curating bespoke domestic journeys.",
      copyrightText:
        d.copyrightText ||
        "VG Holidays. All rights reserved. Domestic Tour Specialist.",
      homepageConfig: toInputJson(mergedHomepage),
      websiteContent: toInputJson(mergedContent),
    },
    update: {
      ...(d.businessName !== undefined ? { businessName: d.businessName } : {}),
      ...(d.tagline !== undefined ? { tagline: d.tagline } : {}),
      ...(waDigits !== undefined ? { whatsappNumber: waDigits } : {}),
      ...(d.phoneDisplay !== undefined ? { phoneDisplay: d.phoneDisplay } : {}),
      ...(d.contactEmail !== undefined ? { contactEmail: d.contactEmail } : {}),
      ...(d.address !== undefined ? { address: d.address } : {}),
      ...(d.workingHours !== undefined ? { workingHours: d.workingHours } : {}),
      ...(d.instagramUrl !== undefined ? { instagramUrl: d.instagramUrl } : {}),
      ...(d.facebookUrl !== undefined ? { facebookUrl: d.facebookUrl } : {}),
      ...(d.youtubeUrl !== undefined ? { youtubeUrl: d.youtubeUrl } : {}),
      ...(d.defaultEnquiryMessage !== undefined
        ? { defaultEnquiryMessage: d.defaultEnquiryMessage }
        : {}),
      ...(d.packageEnquiryTemplate !== undefined
        ? { packageEnquiryTemplate: d.packageEnquiryTemplate }
        : {}),
      ...(d.footerDescription !== undefined
        ? { footerDescription: d.footerDescription }
        : {}),
      ...(d.copyrightText !== undefined ? { copyrightText: d.copyrightText } : {}),
      ...(d.homepageConfig !== undefined
        ? { homepageConfig: toInputJson(mergedHomepage) }
        : {}),
      ...(d.websiteContent !== undefined
        ? { websiteContent: toInputJson(mergedContent) }
        : {}),
    },
  });
    revalidateEntireSite();

  if (oldHero && d.homepageConfig?.heroImage && oldHero !== d.homepageConfig.heroImage) {
    await cleanupUnreferencedUploads([oldHero]).catch(() => {});
  }

  await recordAdminActivity({
    adminId: auth.admin.id,
    adminEmail: auth.admin.email || "",
    action: "UPDATE_SITE_SETTINGS",
    entityType: "SiteSettings",
    entityId: "default",
    summary: "Updated homepage hero, marquee, banners, or global contact configuration",
    req,
  });

  revalidateAllStorefront(["/contact", "/about"]);
  const settings = await getSiteSettings();
  return NextResponse.json({ ok: true, settings });
}
