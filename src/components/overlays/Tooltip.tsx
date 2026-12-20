"use client";
import { Tooltip as T } from "radix-ui";
import type { ReactNode } from "react";
import { TooltipContent } from "./TooltipContent.js";

/** Convenience tooltip with its own provider. Child must accept a ref and DOM props. */
export function Tooltip({
  children,
  content,
  delayDuration = 400,
}: {
  children: ReactNode;
  content: ReactNode;
  delayDuration?: number;
}) {
  return (
    <T.Provider delayDuration={delayDuration}>
      <T.Root>
        <T.Trigger asChild>{children}</T.Trigger>
        <TooltipContent>{content}</TooltipContent>
      </T.Root>
    </T.Provider>
  );
}
