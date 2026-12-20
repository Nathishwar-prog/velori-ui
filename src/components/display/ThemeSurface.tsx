"use client";
import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cx } from "../../utils/classes.js";

export type ThemePalette =
  "glacier" | "cherry" | "aqua" | "lavender" | "pistachio";
export interface ThemeSurfaceProps extends ComponentPropsWithoutRef<"div"> {
  palette?: ThemePalette;
  theme?: "light" | "dark" | "system";
  /** CSS interaction motion. OS reduced-motion always takes precedence. */
  motion?: "subtle" | "expressive" | "none";
}

/** Scoped palette and interaction styling. Import @velori/ui/themes.css after styles.css. */
export const ThemeSurface = forwardRef<HTMLDivElement, ThemeSurfaceProps>(
  function ThemeSurface(
    {
      palette = "glacier",
      theme = "system",
      motion = "expressive",
      className,
      ...props
    },
    ref,
  ) {
    return (
      <div
        {...props}
        ref={ref}
        data-vl-palette={palette}
        data-vl-theme={theme}
        data-vl-motion={motion}
        className={cx("vl-theme-surface", className)}
      />
    );
  },
);
