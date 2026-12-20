"use client";
import { Tabs as T } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const TabsTrigger = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof T.Trigger>
>(function TabsTrigger({ className, ...props }, ref) {
  return (
    <T.Trigger
      {...props}
      ref={ref}
      className={cx("vl-trigger vl-tabs-trigger", className)}
    />
  );
});
