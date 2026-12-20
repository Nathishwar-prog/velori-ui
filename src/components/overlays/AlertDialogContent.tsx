"use client";
import { AlertDialog as A } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const AlertDialogContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof A.Content>
>(function AlertDialogContent({ className, children, ...props }, ref) {
  return (
    <>
      <A.Overlay className="vl-overlay" />
      <A.Content {...props} ref={ref} className={cx("vl-dialog", className)}>
        {children}
      </A.Content>
    </>
  );
});
