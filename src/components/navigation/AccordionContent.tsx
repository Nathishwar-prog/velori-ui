"use client";
import { Accordion as A } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const AccordionContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof A.Content>
>(function AccordionContent({ className, ...props }, ref) {
  return (
    <A.Content
      {...props}
      ref={ref}
      className={cx("vl-accordion-content", className)}
    />
  );
});
