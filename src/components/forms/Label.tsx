"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef, useContext } from "react";
import { cx } from "../../utils/classes.js";
import { FieldContext } from "./field-context.js";

export const Label = forwardRef<
  HTMLLabelElement,
  ComponentPropsWithoutRef<"label">
>(function Label({ className, htmlFor, ...props }, ref) {
  const field = useContext(FieldContext);
  return (
    <label
      {...props}
      htmlFor={htmlFor ?? field?.id}
      ref={ref}
      className={cx("vl-label", className)}
    />
  );
});
