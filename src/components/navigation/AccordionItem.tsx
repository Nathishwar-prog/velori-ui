"use client";
import { Accordion as A } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const AccordionItem = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof A.Item>
>(function AccordionItem({ className, ...props }, ref) {
  return (
    <A.Item
      {...props}
      ref={ref}
      className={cx("vl-accordion-item", className)}
    />
  );
});
