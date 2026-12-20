"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const AvatarGroup = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div">
>(function AvatarGroup({ className, ...props }, ref) {
  return (
    <div {...props} ref={ref} className={cx("vl-avatar-group", className)} />
  );
});
