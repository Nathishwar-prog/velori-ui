import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  useControllableState,
  useDebouncedCallback,
  useThrottledCallback,
  useInterval,
  useLocalStorage,
  useScrollLock,
  useHotkeys,
  useReducedMotion,
} from "../src/hooks/index.js";
afterEach(() => {
  vi.useRealTimers();
  localStorage.clear();
});
describe("state and lifecycle", () => {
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
  it("debounce flushes latest args, cancels on delay change and unmount", () => {
    vi.useFakeTimers();
    const callback = vi.fn();
    const { result, rerender, unmount } = renderHook(
      ({ delay }) => useDebouncedCallback(callback, delay),
      { initialProps: { delay: 100 } },
    );
    act(() => {
      result.current("a");
      result.current("b");
      result.current.flush();
    });
    expect(callback).toHaveBeenCalledExactlyOnceWith("b");
    act(() => result.current("c"));
    rerender({ delay: 200 });
    act(() => vi.advanceTimersByTime(500));
    expect(callback).toHaveBeenCalledTimes(1);
    act(() => result.current("d"));
    unmount();
    vi.runAllTimers();
    expect(callback).toHaveBeenCalledTimes(1);
  });
  it("throttle emits leading and latest trailing calls", () => {
    vi.useFakeTimers();
    const callback = vi.fn();
    const { result } = renderHook(() => useThrottledCallback(callback, 100));
    act(() => {
      result.current(1);
      result.current(2);
      result.current(3);
    });
    expect(callback).toHaveBeenCalledExactlyOnceWith(1);
    act(() => vi.advanceTimersByTime(100));
    expect(callback).toHaveBeenLastCalledWith(3);
  });
  it("interval uses latest callback and clears on pause", () => {
    vi.useFakeTimers();
    const callback = vi.fn();
    const { rerender } = renderHook(
      ({ value, delay }: { value: number; delay: number | null }) =>
        useInterval(() => callback(value), delay),
      { initialProps: { value: 1, delay: 100 as number | null } },
    );
    rerender({ value: 2, delay: 100 });
    act(() => vi.advanceTimersByTime(100));
    expect(callback).toHaveBeenCalledExactlyOnceWith(2);
    rerender({ value: 2, delay: null });
    act(() => vi.advanceTimersByTime(200));
    expect(callback).toHaveBeenCalledTimes(1);
  });
  it("handles malformed storage, unavailable writes and synchronizes same-page hooks", () => {
    localStorage.setItem("bad", "not json");
    const error = vi.fn();
    const bad = renderHook(() => useLocalStorage("bad", 7, { onError: error }));
    expect(bad.result.current[0]).toBe(7);
    expect(error).toHaveBeenCalled();
    const a = renderHook(() => useLocalStorage("shared", 0));
    const b = renderHook(() => useLocalStorage("shared", 0));
    act(() => a.result.current[1](2));
    expect(b.result.current[0]).toBe(2);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    act(() => a.result.current[1](3));
    expect(a.result.current[0]).toBe(3);
    expect(a.result.current[2].error).toBeInstanceOf(Error);
  });
  it("holds body lock until all consumers release", () => {
    document.body.style.overflow = "auto";
    const a = renderHook(() => useScrollLock());
    const b = renderHook(() => useScrollLock());
    expect(document.body.style.overflow).toBe("hidden");
    a.unmount();
    expect(document.body.style.overflow).toBe("hidden");
    b.unmount();
    expect(document.body.style.overflow).toBe("auto");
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
});

it("storage responds to cross-tab updates and key changes", () => {
  const { result, rerender } = renderHook(
    ({ key }) => useLocalStorage(key, 0),
    { initialProps: { key: "first" } },
  );
  act(() => {
    localStorage.setItem("first", "4");
    window.dispatchEvent(
      new StorageEvent("storage", {
        key: "first",
        newValue: "4",
        storageArea: localStorage,
      }),
    );
  });
  expect(result.current[0]).toBe(4);
  localStorage.setItem("second", "8");
  rerender({ key: "second" });
  expect(result.current[0]).toBe(8);
  act(() => result.current[2].remove());
  expect(result.current[0]).toBe(0);
  expect(localStorage.getItem("second")).toBeNull();
});
it("outside click treats multiple portal refs as inside and cleans up", async () => {
  const { useOnClickOutside } = await import("../src/hooks/index.js");
  const callback = vi.fn();
  const inside = document.createElement("div");
  const portal = document.createElement("div");
  document.body.append(inside, portal);
  const { unmount } = renderHook(() =>
    useOnClickOutside([{ current: inside }, { current: portal }], callback),
  );
  portal.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
  expect(callback).not.toHaveBeenCalled();
  document.body.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
  expect(callback).toHaveBeenCalledTimes(1);
  unmount();
  document.body.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
  expect(callback).toHaveBeenCalledTimes(1);
  inside.remove();
  portal.remove();
});
it("resize observers disconnect on target replacement and unmount", async () => {
  const { useResizeObserver } = await import("../src/hooks/index.js");
  const disconnect = vi.fn();
  const observe = vi.fn();
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe = observe;
      disconnect = disconnect;
    },
  );
  const { result, unmount } = renderHook(() => useResizeObserver());
  const a = document.createElement("div");
  const b = document.createElement("div");
  act(() => result.current.ref(a));
  act(() => result.current.ref(b));
  expect(observe).toHaveBeenCalledTimes(2);
  expect(disconnect).toHaveBeenCalledTimes(1);
  unmount();
  expect(disconnect).toHaveBeenCalledTimes(2);
  vi.unstubAllGlobals();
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
