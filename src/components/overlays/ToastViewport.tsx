"use client";
import { Toast as To } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const ToastViewport = forwardRef<
  HTMLOListElement,
  ComponentPropsWithoutRef<typeof To.Viewport>
>(function ToastViewport({ className, ...props }, ref) {
  return (
    <To.Viewport
      {...props}
      ref={ref}
      className={cx("vl-toast-viewport", className)}
    />
  );
});
