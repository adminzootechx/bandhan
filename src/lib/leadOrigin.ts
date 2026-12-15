import type { Enquiry } from "@/lib/admin/types";

/** Where a lead came from, saved with the enquiry. No personal details. */
export type LeadOrigin = Pick<Enquiry, "page" | "cameFrom" | "campaign" | "landingPage">;
type Visit = Required<Pick<Enquiry, "cameFrom">> & Pick<Enquiry, "campaign" | "landingPage">;

const STORAGE_KEY = "bandhan-lead-origin";
const AD_CLICK_PARAMS = ["gclid", "gbraid", "wbraid"];
const PAID_MEDIUMS = /^(cpc|ppc|paid|paidsearch|paid_search|display|ads?)$/i;

function capitalise(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** Works out how someone reached the site from the address and the previous site. */
export function describeVisit(href: string, referrer: string): Visit {
  const url = new URL(href);
  const param = (name: string) => (url.searchParams.get(name) || "").trim().slice(0, 120);
  const source = param("utm_source");
  const medium = param("utm_medium");
  const campaign = param("utm_campaign") || undefined;
  const landingPage = url.pathname.slice(0, 200);

  if (AD_CLICK_PARAMS.some((name) => url.searchParams.has(name)) || (/google/i.test(source) && PAID_MEDIUMS.test(medium))) {
    return { cameFrom: "Google Ads", campaign, landingPage };
  }
  if (source) {
    const name = /^(fb|facebook)/i.test(source) ? "Facebook" : /^(ig|instagram)/i.test(source) ? "Instagram" : capitalise(source);
    return { cameFrom: PAID_MEDIUMS.test(medium) ? `${name} ads` : name, campaign, landingPage };
  }

  let host = "";
  try {
    host = referrer ? new URL(referrer).hostname.replace(/^www\./, "") : "";
  } catch {
    host = "";
  }
  const cameFrom = !host || host === url.hostname.replace(/^www\./, "")
    ? "Direct (typed or saved link)"
    : /(^|\.)google\./.test(host) ? "Google search"
    : /(^|\.)(facebook\.com|fb\.com|fb\.me)$/.test(host) ? "Facebook"
    : /(^|\.)instagram\.com$/.test(host) ? "Instagram"
    : /(^|\.)bing\.com$/.test(host) ? "Bing search"
    : /(^|\.)(whatsapp\.com|wa\.me)$/.test(host) ? "WhatsApp"
    : host.slice(0, 80);
  return { cameFrom, landingPage };
}

/** Run on every page load: keeps the first visit of this tab, unless an ad or tagged link brings the person back. */
export function rememberVisit() {
  try {
    const visit = describeVisit(window.location.href, document.referrer);
    const tagged = visit.cameFrom === "Google Ads" || Boolean(visit.campaign) || /utm_source=/.test(window.location.search);
    if (tagged || !window.sessionStorage.getItem(STORAGE_KEY)) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(visit));
    }
  } catch {
    // Storage blocked: the lead is still sent, just without this.
  }
}

/** The page's name as people see it, e.g. "Homepage" or "Mesmerizing Vietnam". */
function pageName() {
  if (window.location.pathname === "/") return "Homepage";
  const title = document.title.split(" | ")[0].trim();
  return (title || window.location.pathname).slice(0, 120);
}

export function leadOrigin(): LeadOrigin {
  if (typeof window === "undefined") return {};
  let visit: Partial<Visit> = {};
  try {
    visit = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    visit = {};
  }
  return { page: pageName(), ...visit };
}
