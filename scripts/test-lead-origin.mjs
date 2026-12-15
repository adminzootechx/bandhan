import assert from "node:assert/strict";
import { test } from "node:test";
import { describeVisit } from "../src/lib/leadOrigin.ts";

const site = "https://bandhantours.com";

test("a Google ad click is named Google Ads, with its campaign", () => {
  assert.deepEqual(describeVisit(`${site}/?gclid=abc123`, ""), { cameFrom: "Google Ads", campaign: undefined, landingPage: "/" });
  assert.deepEqual(
    describeVisit(`${site}/packages/mesmerizing-vietnam?utm_source=google&utm_medium=cpc&utm_campaign=Vietnam%20Jan`, "https://www.google.com/"),
    { cameFrom: "Google Ads", campaign: "Vietnam Jan", landingPage: "/packages/mesmerizing-vietnam" },
  );
});

test("other visits are named by where they came from", () => {
  const from = (referrer, query = "") => describeVisit(`${site}/${query}`, referrer).cameFrom;
  assert.equal(from("https://www.google.co.in/"), "Google search");
  assert.equal(from("https://l.facebook.com/"), "Facebook");
  assert.equal(from("https://www.instagram.com/"), "Instagram");
  assert.equal(from(""), "Direct (typed or saved link)");
  assert.equal(from(`${site}/packages`), "Direct (typed or saved link)");
  assert.equal(from("https://www.tripadvisor.in/x"), "tripadvisor.in");
  assert.equal(from("", "?utm_source=facebook&utm_medium=paid"), "Facebook ads");
  assert.equal(from("", "?utm_source=newsletter"), "Newsletter");
});
