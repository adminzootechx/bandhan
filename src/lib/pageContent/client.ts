"use client";

import { useMemo } from "react";
import { useCollection } from "@/lib/admin/store";
import { mergePageContent } from "./merge";
import { PAGE_CONTENT, type PageContentId, type PageContentOf } from "./registry";

export interface PageContentRecord {
  id: string;
  content?: unknown;
}

export function usePageContent<K extends PageContentId>(id: K): PageContentOf<K> {
  const { items } = useCollection<PageContentRecord>("pages");
  const saved = items.find((item) => item.id === id)?.content;
  return useMemo(() => mergePageContent(PAGE_CONTENT[id].defaults as PageContentOf<K>, saved), [id, saved]);
}
