"use client";
import { forwardRef } from "react";
import { useClipboard } from "../../internal/useClipboard.js";
import { Input } from "../forms/Input.js";
import type { ButtonProps } from "./Button.js";
import { Button } from "./Button.js";

export interface CopyButtonProps extends ButtonProps {
  text: string;
  onCopyResult?: (success: boolean) => void;
}

export const CopyButton = forwardRef<HTMLButtonElement, CopyButtonProps>(
  function CopyButton(
    { text, onCopyResult, children = "Copy", onClick, ...props },
    ref,
  ) {
    const { copy, status } = useClipboard();
    return (
      <span className="vl-copy">
        <Button
          {...props}
          ref={ref}
          onClick={async (event) => {
            onClick?.(event);
            if (!event.defaultPrevented) {
              const success = await copy(text);
              onCopyResult?.(success);
            }
          }}
        >
          {status === "success" ? "Copied" : children}
        </Button>
        <span className="vl-sr-only" role="status">
          {status === "success"
            ? "Copied to clipboard"
            : status === "error"
              ? "Copy failed. Select and copy the text manually."
              : ""}
        </span>
        {status === "error" && (
          <Input
            aria-label="Text to copy manually"
            readOnly
            value={text}
            onFocus={(event) => event.currentTarget.select()}
          />
        )}
      </span>
    );
  },
);
