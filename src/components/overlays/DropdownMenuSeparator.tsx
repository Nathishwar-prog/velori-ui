"use client";
import { DropdownMenu as M } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const DropdownMenuSeparator = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof M.Separator>
>(function DropdownMenuSeparator({ className, ...props }, ref) {
  return (
    <M.Separator
      {...props}
      ref={ref}
      className={cx("vl-separator", className)}
    />
  );
});
