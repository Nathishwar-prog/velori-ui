"use client";
import { DropdownMenu as M } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const DropdownMenuItem = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof M.Item>
>(function DropdownMenuItem({ className, ...props }, ref) {
  return (
    <M.Item {...props} ref={ref} className={cx("vl-menu-item", className)} />
  );
});
