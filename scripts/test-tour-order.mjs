import assert from "node:assert/strict";
import { test } from "node:test";
import { GROUP_TOUR_ORDER_ID, PACKAGE_ORDER_ID, moveTour, savedTourOrder, sortTours } from "../src/lib/tourOrder.ts";

const tours = ["bali", "sisters", "kerala", "nepal"].map((id) => ({ id }));
const ids = (list) => list.map((tour) => tour.id);
const start = ids(tours);

test("nothing moves until an order is saved", () => {
  assert.deepEqual(savedTourOrder([{ id: "site" }], PACKAGE_ORDER_ID), []);
  assert.deepEqual(ids(sortTours(tours, [])), start);
});

test("Packages and Group Tours keep separate orders", () => {
  const settings = [{ id: "site" }, { id: GROUP_TOUR_ORDER_ID, order: ["nepal"] }, { id: PACKAGE_ORDER_ID, order: ["kerala"] }];
  assert.equal(ids(sortTours(tours, savedTourOrder(settings, GROUP_TOUR_ORDER_ID)))[0], "nepal");
  assert.equal(ids(sortTours(tours, savedTourOrder(settings, PACKAGE_ORDER_ID)))[0], "kerala");
});

test("saved order comes first, newer tours follow, deleted ones are ignored", () => {
  assert.deepEqual(ids(sortTours(tours, ["nepal", "deleted", "bali"])), ["nepal", "bali", "sisters", "kerala"]);
});

test("a tour moves to the position asked for, within the list", () => {
  assert.deepEqual(moveTour(start, start, "nepal", 1), ["nepal", "bali", "sisters", "kerala"]);
  assert.deepEqual(moveTour(start, start, "bali", 2), ["sisters", "bali", "kerala", "nepal"]);
  assert.deepEqual(moveTour(start, start, "bali", 99), ["sisters", "kerala", "nepal", "bali"]);
  assert.deepEqual(moveTour(start, start, "kerala", 0), ["kerala", "bali", "sisters", "nepal"]);
});

test("moving inside one category leaves the other categories where they were", () => {
  assert.deepEqual(moveTour(start, ["bali", "nepal"], "nepal", 1), ["nepal", "sisters", "kerala", "bali"]);
});
