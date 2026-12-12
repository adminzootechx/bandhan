import type { Destination } from "@/data/mockData";

/** Destinations switched on for the homepage, in the order set in Admin → Destinations. */
export function homepageDestinations(destinations: Destination[], limit = 8) {
  return destinations
    .filter((destination) => destination.status !== "draft" && destination.isFeatured !== false)
    .slice(0, limit);
}
