"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export const Card = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function Card({ className, ...props }, ref) {
    return <div {...props} ref={ref} className={cx("vl-card", className)} />;
  },
);
