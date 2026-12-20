"use client";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";
import type { ButtonProps } from "./Button.js";
import { Button } from "./Button.js";

export interface AsyncButtonProps extends ButtonProps {
  status: "idle" | "loading" | "success" | "error";
  successText?: string;
  errorText?: string;
  preventRepeat?: boolean;
}

export const AsyncButton = forwardRef<HTMLButtonElement, AsyncButtonProps>(
  function AsyncButton(
    {
      status,
      successText = "Saved",
      errorText = "Try again",
      preventRepeat = true,
      disabled,
      children,
      className,
      ...props
    },
    ref,
  ) {
    return (
      <Button
        {...props}
        ref={ref}
        className={cx("vl-async-button", className)}
        disabled={disabled || (preventRepeat && status === "loading")}
        aria-busy={status === "loading"}
        data-status={status}
      >
        <span className="vl-async-reserve" aria-hidden="true">
          {children}
        </span>
        <span className="vl-async-label">
          {status === "loading" ? (
            <>
              <span className="vl-spinner" aria-hidden="true" />
              {props.loadingText ?? "Loading"}
            </>
          ) : status === "success" ? (
            successText
          ) : status === "error" ? (
            errorText
          ) : (
            children
          )}
        </span>
      </Button>
    );
  },
);
