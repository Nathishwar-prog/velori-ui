"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function Button({ variant = "primary", size = "md", loading = false, loadingText, fullWidth = false, rounded = false, leftIcon, rightIcon, disabled = false, className, type = "button", children, ref, ...props }) {
    const classes = [
        "vl-button",
        `vl-button-${variant}`,
        `vl-button-${size}`,
        fullWidth && "vl-button-full",
        rounded && "vl-button-rounded",
        loading && "vl-button-loading",
        className,
    ]
        .filter(Boolean)
        .join(" ");
    return (_jsxs("button", { ...props, ref: ref, type: type, className: classes, disabled: disabled || loading, "aria-busy": loading || undefined, children: [loading ? (_jsx("span", { className: "vl-spinner", "aria-hidden": "true" })) : (leftIcon), loading
                ? loadingText ?? children
                : children, !loading && rightIcon] }));
}
Button.displayName = "Button";
