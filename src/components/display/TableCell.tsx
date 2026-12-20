"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";

export const TableCell = forwardRef<
  HTMLTableCellElement,
  ComponentPropsWithoutRef<"td">
>(function TableCell(props, ref) {
  return <td {...props} ref={ref} />;
});
