"use client";
import type { ComponentPropsWithoutRef, CSSProperties } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export interface BorderBeamProps extends ComponentPropsWithoutRef<"div"> {
  duration?: number;
  color?: string;
  radius?: CSSProperties["borderRadius"];
  animated?: boolean;
}

/** Wrapper with a decorative inset border; no overlay intercepts content. */
export const BorderBeam = forwardRef<HTMLDivElement, BorderBeamProps>(
  function BorderBeam(
    {
      duration = 6,
      color = "var(--vl-primary)",
      radius = "var(--vl-radius-xl)",
      animated = true,
      className,
      style,
      ...props
    },
    ref,
  ) {
    return (
      <div
        {...props}
        ref={ref}
        data-animated={animated}
        className={cx("vl-border-beam", className)}
        style={
          {
            "--vl-beam-duration": `${Math.max(0.1, duration)}s`,
            "--vl-beam-color": color,
            borderRadius: radius,
            ...style,
          } as CSSProperties
        }
      />
    );
  },
);
