import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";
import ts from "typescript";

function load(path, overrides = {}) {
  const source = readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } });
  const testModule = { exports: {} };
  vm.runInNewContext(outputText, { module: testModule, exports: testModule.exports, require: (name) => overrides[name] ?? {}, console }, { filename: path });
  return testModule.exports;
}

const pricing = load("src/lib/bookings/pricing.ts", {
  "@/lib/priceLabel": { withTaxMark: (value) => `₹${value}/-*` },
  "@/lib/packageCategory": { packageDestinationLabel: () => "", packageGroupSize: () => "" },
});

const twoAdults = { adults: 2, childrenWithBed: 0, childrenWithoutBed: 0, infants: 0 };
const oneDouble = { singleRooms: 0, doubleRooms: 1, tripleRooms: 0 };
const total = (price, flights) => pricing.calculateQuote({ travellers: twoAdults, rooms: oneDouble, pricing: price, addons: [], flights }).total;

test("the adult price is the starting price, not a stale admin adult price", () => {
  const price = pricing.pricingForStartingPrice("₹59,999/-*", { adultPrice: 45000 });
  assert.equal(price.adultPrice, 59999);
  assert.equal(total(price, "without"), 119998);
});

test("a with-flights date's fare becomes the per-person price, split into land + airfare", () => {
  const date = pricing.bookingDateFare([{ startDate: "2027-01-22", departureType: "mumbai", fare: 79999 }], "2027-01-22");
  const price = pricing.pricingForStartingPrice("₹59,999/-*", { adultPrice: 45000 }, undefined, date);
  assert.equal(price.adultPrice, 59999);
  assert.equal(price.flightPrice, 20000);
  assert.equal(price.flightFrom, "Mumbai");
  assert.equal(total(price, "with"), 159998);
});

test("a Pune date uses Pune as the flights city", () => {
  const date = pricing.bookingDateFare([{ startDate: "2027-02-12", departureType: "pune", fare: 81999 }], "2027-02-12");
  const price = pricing.pricingForStartingPrice("₹59,999/-*", {}, undefined, date);
  assert.equal(price.flightFrom, "Pune");
  assert.equal(total(price, "with"), 163998);
});

test("a land-only date's fare replaces the starting price", () => {
  const date = pricing.bookingDateFare([{ startDate: "2027-02-04", departureType: "joining-leaving", fare: 62000 }], "2027-02-04");
  const price = pricing.pricingForStartingPrice("₹59,999/-*", {}, undefined, date);
  assert.equal(total(price, "without"), 124000);
});

test("with flights and no date fare uses the admin's 'price with flights'", () => {
  const price = pricing.pricingForStartingPrice("₹59,999/-*", { withFlightsPrice: 79999, withFlightsPricePune: 81999 });
  assert.equal(total(price, "with"), 159998);
  const pune = pricing.pricingForStartingPrice("₹59,999/-*", { withFlightsPrice: 79999, withFlightsPricePune: 81999 }, "Pune");
  assert.equal(total(pune, "with"), 163998);
});

test("a date the package doesn't list falls back to the package prices", () => {
  assert.equal(pricing.bookingDateFare([{ startDate: "2027-01-22", fare: 79999 }], "2027-05-01"), undefined);
});
