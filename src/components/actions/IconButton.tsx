"use client";
import { forwardRef } from "react";
import type { ButtonProps } from "./Button.js";
import { Button } from "./Button.js";

export const IconButton = forwardRef<
  HTMLButtonElement,
  ButtonProps & { "aria-label": string }
>(function IconButton(props, ref) {
  return <Button size="icon" {...props} ref={ref} />;
});
