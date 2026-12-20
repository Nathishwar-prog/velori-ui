"use client";
import { Slider as Sl } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export interface SliderProps extends ComponentPropsWithoutRef<typeof Sl.Root> {
  thumbLabels: string[];
}

export const Slider = forwardRef<HTMLSpanElement, SliderProps>(function Slider(
  { className, thumbLabels, ...props },
  ref,
) {
  return (
    <Sl.Root {...props} ref={ref} className={cx("vl-slider", className)}>
      <Sl.Track className="vl-slider-track">
        <Sl.Range className="vl-slider-range" />
      </Sl.Track>
      {thumbLabels.map((label, index) => (
        <Sl.Thumb
          key={index}
          aria-label={label}
          className="vl-control vl-slider-thumb"
        />
      ))}
    </Sl.Root>
  );
});
