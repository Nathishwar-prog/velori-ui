"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";
import { Card } from "../display/Card.js";

export const BentoItem = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div"> & { span?: 1 | 2 | 3 }
>(function BentoItem({ span = 1, className, ...props }, ref) {
  return (
    <Card
      {...props}
      ref={ref}
      className={cx("vl-bento-item", `vl-bento-span-${span}`, className)}
    />
  );
});
