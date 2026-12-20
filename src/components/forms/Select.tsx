"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";
import { useField } from "./field-context.js";

export const Select = forwardRef<
  HTMLSelectElement,
  ComponentPropsWithoutRef<"select">
>(function Select({ className, ...props }, ref) {
  const field = useField(props);
  return (
    <select
      {...props}
      {...field}
      ref={ref}
      className={cx("vl-control vl-select", className)}
    />
  );
});
