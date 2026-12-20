"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef, useState } from "react";
import { Button } from "../actions/Button.js";
import { Input } from "./Input.js";

export const PasswordInput = forwardRef<
  HTMLInputElement,
  Omit<ComponentPropsWithoutRef<"input">, "type">
>(function PasswordInput({ className, disabled, ...props }, ref) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="vl-input-group">
      <Input
        {...props}
        ref={ref}
        className={className}
        disabled={disabled}
        type={visible ? "text" : "password"}
      />
      <Button
        variant="ghost"
        disabled={disabled}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        onClick={() => setVisible((v) => !v)}
      >
        {visible ? "Hide" : "Show"}
      </Button>
    </div>
  );
});
