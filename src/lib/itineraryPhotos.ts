import type { PackageGalleryImage } from "@/data/mockData";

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
