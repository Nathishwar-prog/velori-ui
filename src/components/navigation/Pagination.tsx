"use client";
import type { ComponentPropsWithoutRef } from "react";
import { cx } from "../../utils/classes.js";
import { Button } from "../actions/Button.js";

export interface PaginationProps extends Omit<
  ComponentPropsWithoutRef<"nav">,
  "onChange"
> {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  labels?: { previous: string; next: string; page: (page: number) => string };
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  labels = { previous: "Previous", next: "Next", page: (n) => `Page ${n}` },
  className,
  ...props
}: PaginationProps) {
  const total = Math.max(1, Math.floor(pageCount));
  const current = Math.min(total, Math.max(1, page));
  const pages = [...new Set([1, current - 1, current, current + 1, total])]
    .filter((n) => n > 0 && n <= total)
    .sort((a, b) => a - b);
  return (
    <nav
      aria-label="Pagination"
      {...props}
      className={cx("vl-pagination", className)}
    >
      <Button
        variant="outline"
        disabled={current <= 1}
        onClick={() => onPageChange(current - 1)}
      >
        {labels.previous}
      </Button>
      {pages.map((n, i) => (
        <span key={n}>
          {i > 0 && n - pages[i - 1] > 1 && <span aria-hidden="true"> … </span>}
          <Button
            variant={n === current ? "primary" : "ghost"}
            aria-label={labels.page(n)}
            aria-current={n === current ? "page" : undefined}
            onClick={() => onPageChange(n)}
          >
            {n}
          </Button>
        </span>
      ))}
      <Button
        variant="outline"
        disabled={current >= total}
        onClick={() => onPageChange(current + 1)}
      >
        {labels.next}
      </Button>
    </nav>
  );
}
