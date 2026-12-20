"use client";
import { Dialog as D } from "radix-ui";

// Content is intentionally not portalled by default: scoped theme tokens inherit.
// Use the corresponding Portal with container inside your theme scope when needed.
export const Dialog = D.Root;
