"use client";
import { forwardRef } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Tabs as T, Accordion as A } from "radix-ui";
import { Button } from "./button/Button.js";
import { cx } from "../utils/classes.js";
export const Tabs = T.Root;
export const TabsList = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof T.List>
>(function TabsList({ className, ...props }, ref) {
  return (
    <T.List {...props} ref={ref} className={cx("vl-tabs-list", className)} />
  );
});
export const TabsTrigger = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof T.Trigger>
>(function TabsTrigger({ className, ...props }, ref) {
  return (
    <T.Trigger
      {...props}
      ref={ref}
      className={cx("vl-trigger vl-tabs-trigger", className)}
    />
  );
});
export const TabsContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof T.Content>
>(function TabsContent({ className, ...props }, ref) {
  return (
    <T.Content
      {...props}
      ref={ref}
      className={cx("vl-control vl-tabs-content", className)}
    />
  );
});
export const Accordion = A.Root;
export const AccordionItem = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof A.Item>
>(function AccordionItem({ className, ...props }, ref) {
  return (
    <A.Item
      {...props}
      ref={ref}
      className={cx("vl-accordion-item", className)}
    />
  );
});
export const AccordionTrigger = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof A.Trigger>
>(function AccordionTrigger({ className, children, ...props }, ref) {
  return (
    <A.Header className="vl-accordion-heading">
      <A.Trigger
        {...props}
        ref={ref}
        className={cx("vl-trigger vl-accordion-trigger", className)}
      >
        {children}
        <span aria-hidden="true" className="vl-chevron">
          ⌄
        </span>
      </A.Trigger>
    </A.Header>
  );
});
export const AccordionContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof A.Content>
>(function AccordionContent({ className, ...props }, ref) {
  return (
    <A.Content
      {...props}
      ref={ref}
      className={cx("vl-accordion-content", className)}
    />
  );
});
export const Breadcrumb = forwardRef<
  HTMLElement,
  ComponentPropsWithoutRef<"nav">
>(function Breadcrumb({ className, ...props }, ref) {
  return (
    <nav
      aria-label="Breadcrumb"
      {...props}
      ref={ref}
      className={cx("vl-breadcrumb", className)}
    />
  );
});
export const BreadcrumbList = forwardRef<
  HTMLOListElement,
  ComponentPropsWithoutRef<"ol">
>(function BreadcrumbList({ className, ...props }, ref) {
  return (
    <ol {...props} ref={ref} className={cx("vl-breadcrumb-list", className)} />
  );
});
export const BreadcrumbItem = forwardRef<
  HTMLLIElement,
  ComponentPropsWithoutRef<"li">
>(function BreadcrumbItem(props, ref) {
  return <li {...props} ref={ref} />;
});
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
export interface StepItem {
  id: string;
  label: ReactNode;
  description?: ReactNode;
}
export function Stepper({
  steps,
  current,
  className,
  ...props
}: ComponentPropsWithoutRef<"ol"> & { steps: StepItem[]; current: string }) {
  return (
    <ol {...props} className={cx("vl-stepper", className)}>
      {steps.map((step, i) => (
        <li
          key={step.id}
          aria-current={step.id === current ? "step" : undefined}
        >
          <span className="vl-step-number" aria-hidden="true">
            {i + 1}
          </span>
          <div>
            {step.label}
            {step.description && (
              <div className="vl-description">{step.description}</div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
export const Timeline = forwardRef<
  HTMLOListElement,
  ComponentPropsWithoutRef<"ol">
>(function Timeline({ className, ...props }, ref) {
  return <ol {...props} ref={ref} className={cx("vl-timeline", className)} />;
});
export const TimelineItem = forwardRef<
  HTMLLIElement,
  ComponentPropsWithoutRef<"li">
>(function TimelineItem({ className, ...props }, ref) {
  return (
    <li {...props} ref={ref} className={cx("vl-timeline-item", className)} />
  );
});
