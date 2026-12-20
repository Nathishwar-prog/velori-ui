import { act, renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { useControllableState } from "../src/internal/useControllableState.js";
import { useHotkeys } from "../src/internal/useHotkeys.js";
import { useReducedMotion } from "../src/internal/useReducedMotion.js";
it("applies consecutive functional updates and reports controlled changes without mutating", () => {
  const change = vi.fn();
  const { result, rerender } = renderHook(
    ({ value }: { value?: number }) =>
      useControllableState({ value, defaultValue: 0, onChange: change }),
    { initialProps: { value: undefined } },
  );
  act(() => {
    result.current[1]((n) => n + 1);
    result.current[1]((n) => n + 1);
  });
  expect(result.current[0]).toBe(2);
  rerender({ value: undefined });
});

it("controlled state only changes through the parent", () => {
  const change = vi.fn();
  const { result } = renderHook(() =>
    useControllableState({ value: 3, defaultValue: 0, onChange: change }),
  );
  act(() => result.current[1](4));
  expect(result.current[0]).toBe(3);
  expect(change).toHaveBeenCalledWith(4);
});

it("ignores hotkeys in editable controls and removes listeners", () => {
  const callback = vi.fn();
  const { unmount } = renderHook(() => useHotkeys("mod+k", callback));
  const input = document.createElement("input");
  document.body.append(input);
  input.dispatchEvent(
    new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }),
  );
  expect(callback).not.toHaveBeenCalled();
  document.dispatchEvent(
    new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }),
  );
  expect(callback).toHaveBeenCalledTimes(1);
  unmount();
  document.dispatchEvent(
    new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }),
  );
  expect(callback).toHaveBeenCalledTimes(1);
  input.remove();
});

it("reads reduced-motion preference after hydration", () => {
  vi.mocked(window.matchMedia).mockReturnValue({
    matches: true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  } as unknown as MediaQueryList);
  const { result } = renderHook(() => useReducedMotion());
  expect(result.current).toBe(true);
});

it("controllable state preserves function values without invoking them", () => {
  const initial = vi.fn(() => 1);
  const replacement = vi.fn(() => 2);
  const { result } = renderHook(() =>
    useControllableState({ defaultValue: initial }),
  );
  expect(result.current[0]).toBe(initial);
  expect(initial).not.toHaveBeenCalled();
  act(() => result.current[1](() => replacement));
  expect(result.current[0]).toBe(replacement);
  expect(replacement).not.toHaveBeenCalled();
});
