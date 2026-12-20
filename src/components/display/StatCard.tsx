"use client";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Card } from "./Card.js";

export function StatCard({
  label,
  value,
  detail,
  ...props
}: ComponentPropsWithoutRef<"div"> & {
  label: ReactNode;
  value: ReactNode;
  detail?: ReactNode;
}) {
  return (
    <Card {...props}>
      <div className="vl-description">{label}</div>
      <div className="vl-stat-value">{value}</div>
      {detail && <div className="vl-description">{detail}</div>}
    </Card>
  );
}
