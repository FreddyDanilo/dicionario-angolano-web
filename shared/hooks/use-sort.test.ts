import { renderHook, act } from "@testing-library/react";
import { useSort } from "./use-sort";

interface SampleItem {
  id: number;
  name: string;
  age: number;
  notes?: string | null;
}

const mockItems: SampleItem[] = [
  { id: 1, name: "Charlie", age: 30, notes: "b" },
  { id: 2, name: "Alice", age: 25, notes: null },
  { id: 3, name: "bob", age: 35, notes: "a" },
];

describe("useSort", () => {
  it("should return items in original order when no default sort config is provided", () => {
    const { result } = renderHook(() => useSort(mockItems));

    expect(result.current.items).toEqual(mockItems);
    expect(result.current.sortConfig).toBeNull();
  });

  it("should sort items with default config", () => {
    const { result } = renderHook(() =>
      useSort(mockItems, { key: "age", direction: "asc" }),
    );

    expect(result.current.items.map((i) => i.age)).toEqual([25, 30, 35]);
    expect(result.current.sortConfig).toEqual({ key: "age", direction: "asc" });
  });

  it("should sort string fields case-insensitively ascending and toggle to descending", () => {
    const { result } = renderHook(() => useSort(mockItems));

    act(() => {
      result.current.requestSort("name");
    });

    expect(result.current.sortConfig).toEqual({ key: "name", direction: "asc" });
    expect(result.current.items.map((i) => i.name)).toEqual([
      "Alice",
      "bob",
      "Charlie",
    ]);

    // Request sort again on the same key to toggle to desc
    act(() => {
      result.current.requestSort("name");
    });

    expect(result.current.sortConfig).toEqual({ key: "name", direction: "desc" });
    expect(result.current.items.map((i) => i.name)).toEqual([
      "Charlie",
      "bob",
      "Alice",
    ]);
  });

  it("should reset to asc when sorting by a different key", () => {
    const { result } = renderHook(() =>
      useSort(mockItems, { key: "name", direction: "desc" }),
    );

    act(() => {
      result.current.requestSort("age");
    });

    expect(result.current.sortConfig).toEqual({ key: "age", direction: "asc" });
    expect(result.current.items.map((i) => i.age)).toEqual([25, 30, 35]);
  });

  it("should safely handle null or undefined values during sorting", () => {
    const { result } = renderHook(() => useSort(mockItems));

    act(() => {
      result.current.requestSort("notes");
    });

    // notes: null should become '' and sort first in asc
    expect(result.current.items.map((i) => i.notes)).toEqual([null, "a", "b"]);

    act(() => {
      result.current.requestSort("notes");
    });

    expect(result.current.items.map((i) => i.notes)).toEqual(["b", "a", null]);
  });

  it("should return 0 when elements have identical values", () => {
    const itemsWithDups: SampleItem[] = [
      { id: 1, name: "Alice", age: 25 },
      { id: 2, name: "Alice", age: 25 },
    ];

    const { result } = renderHook(() => useSort(itemsWithDups));

    act(() => {
      result.current.requestSort("name");
    });

    expect(result.current.items.length).toBe(2);
    expect(result.current.items[0].id).toBe(1);
    expect(result.current.items[1].id).toBe(2);
  });
});
