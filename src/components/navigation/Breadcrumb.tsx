"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const Breadcrumb = forwardRef<
  HTMLElement,
  ComponentPropsWithoutRef<"nav">
>(function Breadcrumb({ className, ...props }, ref) {
  return (
    <nav
      aria-label="Breadcrumb"
      {...props}
      ref={ref}
      className={cx("vl-breadcrumb", className)}
    />
  );
});
