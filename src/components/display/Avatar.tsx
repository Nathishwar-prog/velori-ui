"use client";
import { Avatar as A } from "radix-ui";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { forwardRef } from "react";
import { cx } from "../../utils/classes.js";

export interface AvatarProps extends ComponentPropsWithoutRef<typeof A.Root> {
  src?: string;
  alt: string;
  fallback: ReactNode;
}

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { src, alt, fallback, className, ...props },
  ref,
) {
  return (
    <A.Root {...props} ref={ref} className={cx("vl-avatar", className)}>
      <A.Image src={src} alt={alt} className="vl-avatar-image" />
      <A.Fallback
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={!alt || undefined}
      >
        {fallback}
      </A.Fallback>
    </A.Root>
  );
});
