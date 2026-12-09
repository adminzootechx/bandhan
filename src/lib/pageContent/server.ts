import "server-only";

import { isDbConfigured } from "@/lib/db";
import { listCachedPublicContent } from "@/lib/content/cache";
import { mergePageContent } from "./merge";
import { PAGE_CONTENT, type PageContentId, type PageContentOf } from "./registry";

/** Saved copy for a page merged over its defaults; the defaults alone if the database is unavailable. */
export async function getPageContent<K extends PageContentId>(id: K): Promise<PageContentOf<K>> {
  const defaults = PAGE_CONTENT[id].defaults as PageContentOf<K>;
  if (!isDbConfigured()) return defaults;
  try {
    const items = await listCachedPublicContent<{ id: string; content?: unknown }>("pages");
    return mergePageContent(defaults, items.find((item) => item.id === id)?.content);
  } catch (error) {
    console.error(`page content ${id} error:`, error);
    return defaults;
  }
}
