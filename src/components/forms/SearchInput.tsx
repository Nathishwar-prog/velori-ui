"use client";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef, useRef } from "react";
import { useControllableState } from "../../internal/useControllableState.js";
import { Button } from "../actions/Button.js";
import { Input } from "./Input.js";

export interface SearchInputProps extends Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "value" | "defaultValue"
> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  clearLabel?: string;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput(
    {
      value,
      defaultValue = "",
      onValueChange,
      onChange,
      disabled,
      readOnly,
      clearLabel = "Clear search",
      ...props
    },
    ref,
  ) {
    const [query, setQuery] = useControllableState({
      value,
      defaultValue,
      onChange: onValueChange,
    });
    const local = useRef<HTMLInputElement | null>(null);
    return (
      <div className="vl-input-group">
        <Input
          {...props}
          disabled={disabled}
          readOnly={readOnly}
          ref={(node) => {
            local.current = node;
            if (typeof ref === "function") ref(node);
            else if (ref) ref.current = node;
          }}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            onChange?.(event);
          }}
        />
        <Button
          variant="ghost"
          disabled={disabled || readOnly || !query}
          aria-label={clearLabel}
          onClick={() => {
            setQuery("");
            local.current?.focus();
          }}
        >
          ×
        </Button>
      </div>
    );
  },
);
