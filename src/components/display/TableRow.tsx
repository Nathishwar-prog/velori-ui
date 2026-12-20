"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";

export const TableRow = forwardRef<
  HTMLTableRowElement,
  ComponentPropsWithoutRef<"tr">
>(function TableRow(props, ref) {
  return <tr {...props} ref={ref} />;
});
