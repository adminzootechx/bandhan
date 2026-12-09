/**
 * Page copy is stored as a partial JSON copy of the page's default content.
 * Merging walks the defaults, so only fields the page knows about are read and
 * a missing or blank saved value falls back to the shipped text.
 */
export type PageValue = string | PageValue[] | { [key: string]: PageValue };

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function mergePageContent<T>(defaults: T, saved: unknown): T {
  if (typeof defaults === "string") {
    return (typeof saved === "string" && saved.trim() ? saved : defaults) as T;
  }
  if (Array.isArray(defaults)) {
    if (!Array.isArray(saved)) return defaults;
    // An admin may add or remove entries; each saved entry is shaped like the first default.
    const template = defaults[0];
    if (template === undefined) return defaults;
    return saved.map((item, index) => mergePageContent(defaults[index] ?? blankLike(template), item)) as T;
  }
  if (isRecord(defaults)) {
    const source = isRecord(saved) ? saved : {};
    return Object.fromEntries(
      Object.entries(defaults).map(([key, value]) => [key, mergePageContent(value, source[key])])
    ) as T;
  }
  return defaults;
}

/** An empty value with the same shape, used for entries an admin adds. */
export function blankLike<T>(template: T): T {
  if (typeof template === "string") return "" as T;
  if (Array.isArray(template)) return [] as T;
  if (isRecord(template)) {
    return Object.fromEntries(Object.entries(template).map(([key, value]) => [key, blankLike(value)])) as T;
  }
  return template;
}
