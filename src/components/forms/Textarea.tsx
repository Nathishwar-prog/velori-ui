"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";
import { useField } from "./field-context.js";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  ComponentPropsWithoutRef<"textarea">
>(function Textarea({ className, ...props }, ref) {
  const field = useField(props);
  return (
    <textarea
      rows={4}
      {...props}
      {...field}
      ref={ref}
      className={cx("vl-control vl-textarea", className)}
    />
  );
});
