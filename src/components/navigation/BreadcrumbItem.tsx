"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";

export const BreadcrumbItem = forwardRef<
  HTMLLIElement,
  ComponentPropsWithoutRef<"li">
>(function BreadcrumbItem(props, ref) {
  return <li {...props} ref={ref} />;
});
