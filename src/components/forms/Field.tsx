"use client";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { forwardRef, useId } from "react";
import { cx } from "../../utils/classes.js";
import { FieldContext } from "./field-context.js";
import { Label } from "./Label.js";

export interface FieldProps extends ComponentPropsWithoutRef<"div"> {
  label: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  controlId?: string;
}

/** Wrap one control. Compound groups should use fieldset/legend. */
export const Field = forwardRef<HTMLDivElement, FieldProps>(function Field(
  { label, description, error, controlId, children, className, ...props },
  ref,
) {
  const generated = useId();
  const id = controlId ?? generated;
  const describedBy =
    [description ? `${id}-description` : "", error ? `${id}-error` : ""]
      .filter(Boolean)
      .join(" ") || undefined;
  return (
    <FieldContext.Provider
      value={{ id, description: describedBy, invalid: !!error }}
    >
      <div {...props} ref={ref} className={cx("vl-field", className)}>
        <Label>{label}</Label>
        {children}
        {description && (
          <div id={`${id}-description`} className="vl-description">
            {description}
          </div>
        )}
        {error && (
          <div id={`${id}-error`} className="vl-error">
            {error}
          </div>
        )}
      </div>
    </FieldContext.Provider>
  );
});
