import type { ItineraryDay, PackageGalleryImage } from "@/data/mockData";

/** Assign each saved photo to at most one image slot in the day-by-day itinerary. */
export function itineraryDayPhotos(gallery: PackageGalleryImage[], dayCount: number) {
  const seen = new Set<string>();
  const uniquePhotos = gallery.filter((photo) => {
    if (!photo.image || seen.has(photo.image)) return false;
    seen.add(photo.image);
    return true;
  });

  let nextPhoto = 0;
  return Array.from({ length: dayCount }, (_, dayIndex) =>
    dayIndex === 0 || dayIndex % 3 === 2 ? uniquePhotos[nextPhoto++] : undefined
  );
}

/**
 * The photo each day shows: the one chosen in admin, else its automatic one.
 * An automatic photo steps aside once it is chosen for another day, so no photo
 * shows twice by accident, and every other day keeps the photo it had.
 */
export function chosenDayPhotos(gallery: PackageGalleryImage[], days: ItineraryDay[]) {
  const automatic = itineraryDayPhotos(gallery, days.length);
  const chosen = new Set(days.map((day) => day.image).filter(Boolean));
  return days.map((day, index): PackageGalleryImage | undefined => {
    if (day.image === undefined) {
      const photo = automatic[index];
      return photo && !chosen.has(photo.image) ? photo : undefined;
    }
    return day.image ? { image: day.image, caption: day.title } : undefined;
  });
}
