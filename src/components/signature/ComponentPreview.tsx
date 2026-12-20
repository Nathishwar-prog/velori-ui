"use client";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useId, useState } from "react";
import { cx } from "../../utils/classes.js";
import { CopyButton } from "../actions/CopyButton.js";
import { Select } from "../forms/Select.js";
import { Tabs } from "../navigation/Tabs.js";
import { TabsContent } from "../navigation/TabsContent.js";
import { TabsList } from "../navigation/TabsList.js";
import { TabsTrigger } from "../navigation/TabsTrigger.js";

export interface ComponentPreviewProps extends Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> {
  preview: ReactNode;
  code: string;
  codeContent?: ReactNode;
  viewportSizes?: readonly number[];
}

export function ComponentPreview({
  preview,
  code,
  codeContent,
  viewportSizes = [320, 768, 1024],
  className,
  ...props
}: ComponentPreviewProps) {
  const [theme, setTheme] = useState("system");
  const [width, setWidth] = useState("100%");
  const id = useId();
  return (
    <div {...props} className={cx("vl-component-preview", className)}>
      <div className="vl-preview-controls">
        <label htmlFor={`${id}-theme`}>Preview theme</label>
        <Select
          id={`${id}-theme`}
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option value="system">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </Select>
        <label htmlFor={`${id}-width`}>Preview width</label>
        <Select
          id={`${id}-width`}
          value={width}
          onChange={(e) => setWidth(e.target.value)}
        >
          <option value="100%">Responsive</option>
          {viewportSizes.map((size) => (
            <option key={size} value={`${size}px`}>
              {size}px
            </option>
          ))}
        </Select>
      </div>
      <Tabs defaultValue="preview">
        <TabsList aria-label="Component view">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <TabsContent value="preview">
          <div className="vl-preview-scroll">
            <div
              data-vl-theme={theme}
              className="vl-preview-stage"
              style={{ width, maxWidth: "100%" }}
            >
              {preview}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="code">
          {codeContent ?? (
            <pre className="vl-code" tabIndex={0}>
              <code>{code}</code>
            </pre>
          )}
          <CopyButton text={code}>Copy code</CopyButton>
        </TabsContent>
      </Tabs>
    </div>
  );
}
