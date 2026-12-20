"use client";
import { forwardRef, useCallback, useState } from "react";
import type { ComboBoxProps as AriaComboBoxProps } from "react-aria-components";
import {
  ComboBox as AriaComboBox,
  Button,
  FieldError,
  Input,
  Label,
  ListBox,
  ListBoxItem,
  Popover,
  Text,
} from "react-aria-components";
import { cx } from "../../utils/classes.js";

export interface ComboboxOption {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface ComboboxProps extends Omit<
  AriaComboBoxProps<ComboboxOption>,
  "children" | "items" | "defaultItems" | "className"
> {
  options: ComboboxOption[];
  label: string;
  description?: string;
  error?: string;
  placeholder?: string;
  emptyText?: string;
  className?: string;
  inputRef?: React.Ref<HTMLInputElement>;
}

/** Optional @velori/ui/combobox entry; selection keys are stable option IDs. */
export const Combobox = forwardRef<HTMLDivElement, ComboboxProps>(
  function Combobox(
    {
      options,
      label,
      description,
      error,
      placeholder,
      emptyText = "No results",
      className,
      inputRef,
      ...props
    },
    ref,
  ) {
    const [container, setContainer] = useState<HTMLDivElement | null>(null);
    const attach = useCallback(
      (node: HTMLDivElement | null) => {
        setContainer(node);
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );
    return (
      <AriaComboBox
        defaultItems={options}
        disabledKeys={options.filter((o) => o.disabled).map((o) => o.id)}
        {...props}
        ref={attach}
        className={cx("vl-field vl-combobox", className)}
      >
        <Label className="vl-label">{label}</Label>
        <div className="vl-input-group">
          <Input
            ref={inputRef}
            placeholder={placeholder}
            className="vl-control vl-input"
          />
          <Button
            className="vl-trigger vl-combobox-toggle"
            aria-label={`Show ${label} options`}
          >
            ⌄
          </Button>
        </div>
        {description && (
          <Text slot="description" className="vl-description">
            {description}
          </Text>
        )}
        <FieldError className="vl-error">{error}</FieldError>
        <Popover
          UNSTABLE_portalContainer={container ?? undefined}
          className="vl-menu vl-combobox-popup"
        >
          <ListBox<ComboboxOption>
            className="vl-listbox"
            renderEmptyState={() => emptyText}
          >
            {(item) => (
              <ListBoxItem
                id={item.id}
                textValue={item.label}
                className="vl-menu-item"
              >
                {item.label}
              </ListBoxItem>
            )}
          </ListBox>
        </Popover>
      </AriaComboBox>
    );
  },
);
