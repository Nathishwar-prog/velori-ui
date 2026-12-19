"use client";
import { forwardRef } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import {
  Dialog as D,
  AlertDialog as A,
  Popover as P,
  DropdownMenu as M,
  Tooltip as T,
  Toast as To,
} from "radix-ui";
import { cx } from "../utils/classes.js";

// Content is intentionally not portalled by default: scoped theme tokens inherit.
// Use the corresponding Portal with container inside your theme scope when needed.
export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;
export const DialogPortal = D.Portal;
export const DialogTitle = D.Title;
export const DialogDescription = D.Description;
export const DialogContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof D.Content>
>(function DialogContent({ className, children, ...props }, ref) {
  return (
    <>
      <D.Overlay className="vl-overlay" />
      <D.Content {...props} ref={ref} className={cx("vl-dialog", className)}>
        {children}
      </D.Content>
    </>
  );
});
export const AlertDialog = A.Root;
export const AlertDialogTrigger = A.Trigger;
export const AlertDialogPortal = A.Portal;
export const AlertDialogTitle = A.Title;
export const AlertDialogDescription = A.Description;
export const AlertDialogAction = A.Action;
export const AlertDialogCancel = A.Cancel;
export const AlertDialogContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof A.Content>
>(function AlertDialogContent({ className, children, ...props }, ref) {
  return (
    <>
      <A.Overlay className="vl-overlay" />
      <A.Content {...props} ref={ref} className={cx("vl-dialog", className)}>
        {children}
      </A.Content>
    </>
  );
});
export const Drawer = D.Root;
export const DrawerTrigger = D.Trigger;
export const DrawerClose = D.Close;
export const DrawerTitle = D.Title;
export const DrawerDescription = D.Description;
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
export const Popover = P.Root;
export const PopoverTrigger = P.Trigger;
export const PopoverClose = P.Close;
export const PopoverPortal = P.Portal;
export const PopoverAnchor = P.Anchor;
export const PopoverContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof P.Content>
>(function PopoverContent({ className, sideOffset = 8, ...props }, ref) {
  return (
    <P.Content
      {...props}
      sideOffset={sideOffset}
      ref={ref}
      className={cx("vl-popover", className)}
    />
  );
});
export const DropdownMenu = M.Root;
export const DropdownMenuTrigger = M.Trigger;
export const DropdownMenuPortal = M.Portal;
export const DropdownMenuGroup = M.Group;
export const DropdownMenuContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof M.Content>
>(function DropdownMenuContent({ className, sideOffset = 8, ...props }, ref) {
  return (
    <M.Content
      {...props}
      sideOffset={sideOffset}
      ref={ref}
      className={cx("vl-menu", className)}
    />
  );
});
export const DropdownMenuItem = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof M.Item>
>(function DropdownMenuItem({ className, ...props }, ref) {
  return (
    <M.Item {...props} ref={ref} className={cx("vl-menu-item", className)} />
  );
});
export const DropdownMenuLabel = M.Label;
export const DropdownMenuSeparator = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof M.Separator>
>(function DropdownMenuSeparator({ className, ...props }, ref) {
  return (
    <M.Separator
      {...props}
      ref={ref}
      className={cx("vl-separator", className)}
    />
  );
});
export const TooltipProvider = T.Provider;
export const TooltipRoot = T.Root;
export const TooltipTrigger = T.Trigger;
export const TooltipPortal = T.Portal;
export const TooltipContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof T.Content>
>(function TooltipContent({ className, sideOffset = 6, ...props }, ref) {
  return (
    <T.Content
      {...props}
      sideOffset={sideOffset}
      ref={ref}
      className={cx("vl-tooltip", className)}
    />
  );
});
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
export const ToastProvider = To.Provider;
export const Toast = forwardRef<
  HTMLLIElement,
  ComponentPropsWithoutRef<typeof To.Root>
>(function Toast({ className, ...props }, ref) {
  return <To.Root {...props} ref={ref} className={cx("vl-toast", className)} />;
});
export const ToastTitle = To.Title;
export const ToastDescription = To.Description;
export const ToastAction = To.Action;
export const ToastClose = To.Close;
export const ToastViewport = forwardRef<
  HTMLOListElement,
  ComponentPropsWithoutRef<typeof To.Viewport>
>(function ToastViewport({ className, ...props }, ref) {
  return (
    <To.Viewport
      {...props}
      ref={ref}
      className={cx("vl-toast-viewport", className)}
    />
  );
});
