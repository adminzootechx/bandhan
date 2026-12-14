import assert from "node:assert/strict";
import { test } from "node:test";
import { chosenDayPhotos, itineraryDayPhotos } from "../src/lib/itineraryPhotos.ts";

test("itinerary photos do not repeat when the trip has more days than gallery photos", () => {
  const gallery = [
    { image: "/shillong.jpg", caption: "Shillong" },
    { image: "/kaziranga.jpg", caption: "Kaziranga" },
    { image: "/shillong.jpg", caption: "Duplicate upload" },
    { image: "/tawang.jpg", caption: "Tawang" },
  ];

  const assigned = itineraryDayPhotos(gallery, 10).map((photo) => photo?.image);
  assert.deepEqual(assigned, [
    "/shillong.jpg", undefined, "/kaziranga.jpg", undefined, undefined,
    "/tawang.jpg", undefined, undefined, undefined, undefined,
  ]);
  assert.equal(new Set(assigned.filter(Boolean)).size, assigned.filter(Boolean).length);
});

test("a trip without gallery photos has no itinerary images", () => {
  assert.deepEqual(itineraryDayPhotos([], 4), [undefined, undefined, undefined, undefined]);
});

test("a photo chosen for a day shows on that day only and leaves the others alone", () => {
  const gallery = [{ image: "/a.jpg", caption: "A" }, { image: "/b.jpg", caption: "B" }];
  const day = (number, image) => ({ day: number, title: `Day ${number}`, description: "", meals: "", ...(image === undefined ? {} : { image }) });
  const shown = (days) => chosenDayPhotos(gallery, days).map((photo) => photo?.image);

  assert.deepEqual(shown([day(1), day(2), day(3)]), ["/a.jpg", undefined, "/b.jpg"]);
  assert.deepEqual(shown([day(1), day(2, "/mine.jpg"), day(3)]), ["/a.jpg", "/mine.jpg", "/b.jpg"]);
  assert.deepEqual(shown([day(1, ""), day(2), day(3)]), [undefined, undefined, "/b.jpg"]);
  // Choosing day 1's automatic photo for day 2 moves it there instead of showing it twice.
  assert.deepEqual(shown([day(1), day(2, "/a.jpg"), day(3)]), [undefined, "/a.jpg", "/b.jpg"]);
});
