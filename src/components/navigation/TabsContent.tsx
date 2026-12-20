"use client";
import { Tabs as T } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const TabsContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof T.Content>
>(function TabsContent({ className, ...props }, ref) {
  return (
    <T.Content
      {...props}
      ref={ref}
      className={cx("vl-control vl-tabs-content", className)}
    />
  );
});
