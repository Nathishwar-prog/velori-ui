"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";
import { useField } from "./field-context.js";

export const Input = forwardRef<
  HTMLInputElement,
  ComponentPropsWithoutRef<"input">
>(function Input({ className, ...props }, ref) {
  const field = useField(props);
  return (
    <input
      {...props}
      {...field}
      ref={ref}
      className={cx("vl-control vl-input", className)}
    />
  );
});
