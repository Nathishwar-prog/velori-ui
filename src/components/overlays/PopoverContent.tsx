"use client";
import { Popover as P } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const PopoverContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof P.Content>
>(function PopoverContent({ className, sideOffset = 8, ...props }, ref) {
  return (
    <P.Content
      {...props}
      sideOffset={sideOffset}
      ref={ref}
      className={cx("vl-popover", className)}
    />
  );
});
