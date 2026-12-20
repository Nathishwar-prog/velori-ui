"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export interface CardProps extends ComponentPropsWithoutRef<"div"> {
  /** Visual treatment only; does not turn a card into an interactive control. */
  effect?: "none" | "lift" | "glow";
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { effect, className, ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      data-vl-effect={effect}
      className={cx("vl-card", className)}
    />
  );
});
