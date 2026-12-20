"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { Input } from "./Input.js";

export interface OTPInputProps extends Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "size"
> {
  length?: number;
}

/** Single native field: autofill, paste, selection, form submission and leading zeroes work. */
export const OTPInput = forwardRef<HTMLInputElement, OTPInputProps>(
  function OTPInput({ length = 6, ...props }, ref) {
    return (
      <Input
        autoComplete="one-time-code"
        inputMode="numeric"
        pattern={`[0-9]{${length}}`}
        minLength={length}
        maxLength={length}
        {...props}
        type="text"
        ref={ref}
      />
    );
  },
);
