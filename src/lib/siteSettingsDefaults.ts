import type { SiteSettings } from "@/lib/admin/types";

export const SITE_SETTINGS_ID = "site";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: SITE_SETTINGS_ID,
  phone: "+91 94223 32610",
  whatsapp: "+91 82751 43034",
  email: "info@bandhantours.com",
  address: "226, Lodha Supremus Tower 2, Road No. 22, Wagle Industrial Estate, Thane West – 400604",
  officeHours: "Monday–Saturday · 10:00 am–7:00 pm IST",
  facebookUrl: "https://www.facebook.com/bandhantours1222",
  instagramUrl: "https://www.instagram.com/bandhantours",
  linkedinUrl: "https://www.linkedin.com/company/82365776/admin",
  footerAbout:
    "We create custom travel experiences designed to showcase the authentic colors and rich culture of every destination.",
  footerNewsletter:
    "Subscribe to get exclusive discounts, group tour announcements, and travel stories direct to your inbox.",
  corporateName: "Nikita Patil",
  corporateRole: "Corporate sales and operations",
  corporatePhone: "+91 91756 85400",
  corporateEmail: "nikita@bandhantours.com",
};
