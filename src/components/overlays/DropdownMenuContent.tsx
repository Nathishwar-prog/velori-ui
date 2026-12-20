"use client";
import { DropdownMenu as M } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const DropdownMenuContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof M.Content>
>(function DropdownMenuContent({ className, sideOffset = 8, ...props }, ref) {
  return (
    <M.Content
      {...props}
      sideOffset={sideOffset}
      ref={ref}
      className={cx("vl-menu", className)}
    />
  );
});
