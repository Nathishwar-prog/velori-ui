"use client";
import { Dialog as D } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";
import { DialogContent } from "./DialogContent.js";

export const DrawerContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof D.Content> & { side?: "start" | "end" }
>(function DrawerContent({ side = "end", className, ...props }, ref) {
  return (
    <DialogContent
      {...props}
      ref={ref}
      className={cx("vl-drawer", `vl-drawer-${side}`, className)}
    />
  );
});
