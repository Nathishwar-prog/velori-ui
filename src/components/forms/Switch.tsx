"use client";
import { Switch as S } from "radix-ui";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";
import { useField } from "./field-context.js";

export const Switch = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof S.Root>
>(function Switch({ className, ...props }, ref) {
  const field = useField(props);
  return (
    <S.Root
      {...props}
      {...field}
      ref={ref}
      className={cx("vl-control vl-switch", className)}
    >
      <S.Thumb className="vl-switch-thumb" />
    </S.Root>
  );
});
