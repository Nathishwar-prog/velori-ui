"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";
import { useField } from "./field-context.js";

export const Checkbox = forwardRef<
  HTMLInputElement,
  Omit<ComponentPropsWithoutRef<"input">, "type">
>(function Checkbox({ className, ...props }, ref) {
  const field = useField(props);
  return (
    <input
      {...props}
      {...field}
      type="checkbox"
      ref={ref}
      className={cx("vl-control vl-checkbox", className)}
    />
  );
});
