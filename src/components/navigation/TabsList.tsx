"use client";
import { Tabs as T } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const TabsList = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof T.List>
>(function TabsList({ className, ...props }, ref) {
  return (
    <T.List {...props} ref={ref} className={cx("vl-tabs-list", className)} />
  );
});
