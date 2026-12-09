import { aboutDefaults } from "./about";
import { homeDefaults } from "./home";
import { footerDefaults } from "./footer";
import { miceDefaults } from "./mice";

/** Every page whose copy can be edited from Admin → Page Content. */
export const PAGE_CONTENT = {
  home: { label: "Home page", path: "/", defaults: homeDefaults },
  about: { label: "About page", path: "/about", defaults: aboutDefaults },
  mice: { label: "Corporate & MICE page", path: "/mice", defaults: miceDefaults },
  footer: { label: "Footer", path: "/", defaults: footerDefaults },
} as const;

export type PageContentId = keyof typeof PAGE_CONTENT;
export type PageContentOf<K extends PageContentId> = (typeof PAGE_CONTENT)[K]["defaults"];

export function isPageContentId(value: string): value is PageContentId {
  return Object.hasOwn(PAGE_CONTENT, value);
}
