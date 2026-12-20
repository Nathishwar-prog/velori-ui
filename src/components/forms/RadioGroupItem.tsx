"use client";
import { RadioGroup as R } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const RadioGroupItem = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof R.Item>
>(function RadioGroupItem({ className, children, ...props }, ref) {
  return (
    <R.Item
      {...props}
      ref={ref}
      className={cx("vl-control vl-radio", className)}
    >
      <R.Indicator className="vl-radio-dot" />
      {children}
    </R.Item>
  );
});
