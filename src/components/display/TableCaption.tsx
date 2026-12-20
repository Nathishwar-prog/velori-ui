"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";

export const TableCaption = forwardRef<
  HTMLTableCaptionElement,
  ComponentPropsWithoutRef<"caption">
>(function TableCaption(props, ref) {
  return <caption {...props} ref={ref} />;
});
