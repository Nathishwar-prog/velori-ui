"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const Link = forwardRef<
  HTMLAnchorElement,
  ComponentPropsWithoutRef<"a">
>(function Link({ className, rel, target, ...props }, ref) {
  return (
    <a
      {...props}
      ref={ref}
      target={target}
      rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
      className={cx("vl-link", className)}
    />
  );
});
