"use client";
import type { ComponentPropsWithoutRef } from "react";

export function Spinner({
  label = "Loading",
  className,
  ...props
}: ComponentPropsWithoutRef<"span"> & { label?: string }) {
  return (
    <span {...props} role="status" className={className}>
      <span className="vl-spinner" aria-hidden="true" />
      <span className="vl-sr-only">{label}</span>
    </span>
  );
}
