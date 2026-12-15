"use client";

import { useEffect } from "react";
import { rememberVisit } from "@/lib/leadOrigin";

/** Notes how the visitor reached the site, so their enquiry can say so. */
export default function RememberVisit() {
  useEffect(() => rememberVisit(), []);
  return null;
}
