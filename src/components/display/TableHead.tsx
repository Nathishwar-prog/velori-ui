"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";

export const TableHead = forwardRef<
  HTMLTableSectionElement,
  ComponentPropsWithoutRef<"thead">
>(function TableHead(props, ref) {
  return <thead {...props} ref={ref} />;
});
