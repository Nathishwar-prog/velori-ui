"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const ButtonGroup = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div">
>(function ButtonGroup({ className, ...props }, ref) {
  return (
    <div
      role="group"
      {...props}
      ref={ref}
      className={cx("vl-button-group", className)}
    />
  );
});
