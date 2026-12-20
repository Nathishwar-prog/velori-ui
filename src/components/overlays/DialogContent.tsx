"use client";
import { Dialog as D } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const DialogContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof D.Content>
>(function DialogContent({ className, children, ...props }, ref) {
  return (
    <>
      <D.Overlay className="vl-overlay" />
      <D.Content {...props} ref={ref} className={cx("vl-dialog", className)}>
        {children}
      </D.Content>
    </>
  );
});
