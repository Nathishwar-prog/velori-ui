"use client";
import { Tooltip as T } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const TooltipContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof T.Content>
>(function TooltipContent({ className, sideOffset = 6, ...props }, ref) {
  return (
    <T.Content
      {...props}
      sideOffset={sideOffset}
      ref={ref}
      className={cx("vl-tooltip", className)}
    />
  );
});
