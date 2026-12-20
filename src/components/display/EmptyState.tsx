"use client";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "../../utils/classes.js";

export function EmptyState({
  title,
  description,
  children,
  className,
  ...props
}: Omit<ComponentPropsWithoutRef<"div">, "title"> & {
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <div {...props} className={cx("vl-empty", className)}>
      <h3>{title}</h3>
      {description && <p className="vl-description">{description}</p>}
      {children}
    </div>
  );
}
