"use client";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { forwardRef } from "react";

export type ButtonVariant =
  "primary" | "secondary" | "outline" | "ghost" | "danger" | "success" | "link";

export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl" | "icon";

export interface ButtonProps extends ComponentPropsWithRef<"button"> {
  /** Opt-in hover treatment; disabled/loading buttons remain still. */
  effect?: "none" | "sheen" | "lift" | "glow";
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
  rounded?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      effect,
      size = "md",
      loading = false,
      loadingText,
      fullWidth = false,
      rounded = false,
      leftIcon,
      rightIcon,
      disabled = false,
      className,
      type = "button",
      children,
      ...props
    },
    ref,
  ) {
    const classes = [
      "vl-button",
      `vl-button-${variant}`,
      `vl-button-${size}`,
      fullWidth && "vl-button-full",
      rounded && "vl-button-rounded",
      loading && "vl-button-loading",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        {...props}
        ref={ref}
        type={type}
        className={classes}
        data-vl-effect={effect}
        disabled={disabled || loading}
        aria-busy={loading || props["aria-busy"] || undefined}
      >
        {loading ? (
          <span className="vl-spinner" aria-hidden="true" />
        ) : (
          leftIcon
        )}

        {loading ? (loadingText ?? children) : children}

        {!loading && rightIcon}
      </button>
    );
  },
);

Button.displayName = "Button";
