import type { TourPackage } from "@/data/mockData";

export const PACKAGE_MENU_SECTIONS = ["Northeast India", "Domestic", "International", "Group Tours"] as const;
export type PackageMenuSection = (typeof PACKAGE_MENU_SECTIONS)[number];

/**
 * The header dropdown before it became editable. A package that has never had
 * "Show in menu" saved keeps this placement and label, so nothing moves until
 * an admin changes it.
 */
const DEFAULT_MENU: Array<[id: string, label: string, section: PackageMenuSection]> = [
  ["3-sisters-tour", "Assam, Meghalaya & Arunachal", "Northeast India"],
  ["4-sisters-tour", "Nagaland, Manipur, Tripura & Mizoram", "Northeast India"],
  ["sikkim-darjeeling-6n", "Sikkim & Darjeeling", "Northeast India"],
  ["sikkim-darjeeling-9n", "Sikkim, Lachung & Darjeeling", "Northeast India"],
  ["andaman-tour", "Andaman Tour", "Domestic"],
  ["andaman-baratang-tour", "Andaman with Baratang", "Domestic"],
  ["ayodhya-varanasi", "Ayodhya & Varanasi", "Domestic"],
  ["kerala-kanyakumari", "Kerala & Kanyakumari", "Domestic"],
  ["rajasthan-marwad", "Rajasthan Marwad", "Domestic"],
  ["sampurna-karnataka", "Sampurna Karnataka", "Domestic"],
  ["south-india-temple-tour", "South India Temple Tour", "Domestic"],
  ["special-kerala", "Special Kerala", "Domestic"],
  ["bali-island-dreams", "Bali — Island of Dreams", "International"],
  ["amazing-thailand", "Amazing Thailand", "International"],
  ["singapore-malaysia-thailand", "Singapore, Malaysia & Thailand", "International"],
  ["mesmerizing-vietnam", "Mesmerizing Vietnam", "International"],
  ["bhutan-tour", "Bhutan Tour", "International"],
  ["best-of-europe-2027", "Best of Europe", "International"],
  ["japan-autumn-delights", "Japan Autumn Delights", "International"],
  ["scandinavia-northern-lights", "Scandinavia & Northern Lights", "International"],
  ["nepal", "Nepal", "International"],
];
const DEFAULT_ORDER = new Map(DEFAULT_MENU.map(([id], index) => [id, index]));
const DEFAULT_LABEL = new Map(DEFAULT_MENU.map(([id, label]) => [id, label]));
const DEFAULT_SECTION = new Map(DEFAULT_MENU.map(([id, , section]) => [id, section]));

const CATEGORY_SECTION: Record<string, PackageMenuSection> = {
  "north east": "Northeast India",
  domestic: "Domestic",
  international: "International",
  "group tours": "Group Tours",
};

export function isInPackageMenu(pkg: TourPackage) {
  return pkg.showInMenu ?? DEFAULT_ORDER.has(pkg.id);
}

export function defaultMenuLabel(pkg: TourPackage) {
  return DEFAULT_LABEL.get(pkg.id) || pkg.title;
}

export function packageMenuLabel(pkg: TourPackage) {
  return pkg.menuLabel?.trim() || defaultMenuLabel(pkg);
}

export function packageMenuSection(pkg: TourPackage): PackageMenuSection {
  if (pkg.menuSection && PACKAGE_MENU_SECTIONS.includes(pkg.menuSection)) return pkg.menuSection;
  return DEFAULT_SECTION.get(pkg.id) || CATEGORY_SECTION[(pkg.category || "").trim().toLowerCase()] || "Domestic";
}

export interface PackageMenuGroup {
  heading: string;
  items: Array<{ label: string; href: string }>;
}

export function buildPackageMenu(packages: TourPackage[]): PackageMenuGroup[] {
  const visible = packages.filter((pkg) => pkg.status !== "draft" && isInPackageMenu(pkg));
  return PACKAGE_MENU_SECTIONS.map((heading) => {
    const items = visible
      .map((pkg, index) => ({ pkg, index }))
      .filter(({ pkg }) => packageMenuSection(pkg) === heading)
      // Original menu entries keep their order; newly added ones follow in catalogue order.
      .sort((a, b) => (DEFAULT_ORDER.get(a.pkg.id) ?? 1000 + a.index) - (DEFAULT_ORDER.get(b.pkg.id) ?? 1000 + b.index))
      .map(({ pkg }) => ({ label: packageMenuLabel(pkg), href: `/packages/${pkg.id}` }));
    return { heading, items };
  }).filter((group) => group.items.length > 0);
}
