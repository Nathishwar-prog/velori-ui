"use client";
import { useMediaQuery } from "./useMediaQuery.js";

/** Conservatively disable motion until the client preference is known. */
export function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)", true);
}
