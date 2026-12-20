"use client";
import { Accordion as A } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const AccordionTrigger = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof A.Trigger>
>(function AccordionTrigger({ className, children, ...props }, ref) {
  return (
    <A.Header className="vl-accordion-heading">
      <A.Trigger
        {...props}
        ref={ref}
        className={cx("vl-trigger vl-accordion-trigger", className)}
      >
        {children}
        <span aria-hidden="true" className="vl-chevron">
          ⌄
        </span>
      </A.Trigger>
    </A.Header>
  );
});
