/** Join optional class names without a runtime styling dependency. */
export function cx(...values: (string | false | null | undefined)[]) {
  return values.filter(Boolean).join(" ");
}
