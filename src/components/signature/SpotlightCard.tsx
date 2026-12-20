"use client";
import type { ComponentPropsWithoutRef, CSSProperties } from "react";
import { forwardRef } from "react";
import { useReducedMotion } from "../../internal/useReducedMotion.js";
import { cx } from "../../utils/classes.js";
import { Card } from "../display/Card.js";

export interface SpotlightCardProps extends ComponentPropsWithoutRef<"div"> {
  effect?: boolean;
  /** CSS color used for the pointer highlight. Defaults to the current accent. */
  spotlightColor?: string;
}

export const SpotlightCard = forwardRef<HTMLDivElement, SpotlightCardProps>(
  function SpotlightCard(
    {
      effect = true,
      spotlightColor,
      style,
      className,
      onPointerMove,
      onPointerLeave,
      ...props
    },
    ref,
  ) {
    const reduced = useReducedMotion();
    return (
      <Card
        {...props}
        ref={ref}
        style={
          { "--vl-spotlight-color": spotlightColor, ...style } as CSSProperties
        }
        className={cx(
          "vl-spotlight",
          effect && !reduced && "vl-spotlight-enabled",
          className,
        )}
        onPointerMove={(event) => {
          onPointerMove?.(event);
          if (
            event.defaultPrevented ||
            !effect ||
            reduced ||
            event.pointerType === "touch"
          )
            return;
          const bounds = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty(
            "--vl-pointer-x",
            `${event.clientX - bounds.left}px`,
          );
          event.currentTarget.style.setProperty(
            "--vl-pointer-y",
            `${event.clientY - bounds.top}px`,
          );
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event);
          event.currentTarget.style.removeProperty("--vl-pointer-x");
          event.currentTarget.style.removeProperty("--vl-pointer-y");
        }}
      />
    );
  },
);
