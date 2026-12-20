"use client";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "../../utils/classes.js";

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
