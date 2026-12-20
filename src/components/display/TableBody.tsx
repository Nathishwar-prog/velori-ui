"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";

export const TableBody = forwardRef<
  HTMLTableSectionElement,
  ComponentPropsWithoutRef<"tbody">
>(function TableBody(props, ref) {
  return <tbody {...props} ref={ref} />;
});
