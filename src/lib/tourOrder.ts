/**
 * The admin's order for the Packages page and for the Group Tours page. Each is
 * one record of its own in the "settings" collection, so sorting one page never
 * moves tours on the other, on the homepage or in the menu.
 */
export const PACKAGE_ORDER_ID = "package-order";
export const GROUP_TOUR_ORDER_ID = "group-tour-order";

export interface TourOrder {
  id: string;
  /** Package ids, first tour first. */
  order?: string[];
}

export function savedTourOrder(settings: TourOrder[], id: string): string[] {
  const order = settings.find((record) => record.id === id)?.order;
  return Array.isArray(order) ? order : [];
}

/** Tours in the saved order. Ones added since keep their usual order at the end. */
export function sortTours<T extends { id: string }>(tours: T[], order: string[]): T[] {
  const position = new Map(order.map((id, index) => [id, index]));
  const rank = (tour: T) => position.get(tour.id) ?? order.length;
  return [...tours].sort((a, b) => rank(a) - rank(b));
}

/**
 * Moves one id to `position` (counted from 1) within `listed`, the ids on screen.
 * When that is only one category, tours of other categories in `all` stay put.
 */
export function moveTour(all: string[], listed: string[], id: string, position: number): string[] {
  const rest = listed.filter((value) => value !== id);
  const index = Math.min(Math.max(Math.round(position), 1), listed.length) - 1;
  const moved = [...rest.slice(0, index), id, ...rest.slice(index)];
  const onScreen = new Set(listed);
  let next = 0;
  return all.map((value) => (onScreen.has(value) ? moved[next++] : value));
}
