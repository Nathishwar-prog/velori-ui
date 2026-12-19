"use client";
import { forwardRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import type { LucideIcon } from "lucide-react";
export {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  ChevronDown,
  ChevronRight,
  Check,
  X,
  Plus,
  Minus,
  Search,
  Copy,
  ExternalLink,
  Menu,
  Settings,
  Sun,
  Moon,
  Upload,
  Download,
  Info,
  TriangleAlert,
  CircleX,
  Eye,
  EyeOff,
  LoaderCircle,
} from "lucide-react";
export interface IconProps extends Omit<
  ComponentPropsWithoutRef<"svg">,
  "children"
> {
  icon: LucideIcon;
  label?: string;
  size?: number | string;
  strokeWidth?: number;
}
/** Unlabelled icons are decorative. Supply label for a standalone meaningful icon. */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { icon: Glyph, label, size = 20, strokeWidth = 1.75, ...props },
  ref,
) {
  return (
    <Glyph
      {...props}
      ref={ref}
      size={size}
      strokeWidth={strokeWidth}
      color="currentColor"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
    />
  );
});
