import type { ComponentPropsWithRef, ReactNode } from "react";
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger" | "success" | "link";
export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl" | "icon";
export interface ButtonProps extends ComponentPropsWithRef<"button"> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
    loadingText?: string;
    fullWidth?: boolean;
    rounded?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
}
export declare function Button({ variant, size, loading, loadingText, fullWidth, rounded, leftIcon, rightIcon, disabled, className, type, children, ref, ...props }: ButtonProps): import("react").JSX.Element;
export declare namespace Button {
    var displayName: string;
}
//# sourceMappingURL=Button.d.ts.map