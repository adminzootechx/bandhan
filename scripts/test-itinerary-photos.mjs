import assert from "node:assert/strict";
import { test } from "node:test";
import { itineraryDayPhotos } from "../src/lib/itineraryPhotos.ts";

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
