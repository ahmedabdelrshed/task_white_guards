import { useEffect, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";

export function useDraggableColumns<TData>(initialColumns: ColumnDef<TData, any>[]) {
  const MAX_VISIBLE_COLUMNS = 9;

  const [orderedColumns, setOrderedColumns] = useState(initialColumns);
  const storageKey = `table-column-visibility-${initialColumns.map((c) => c.id).join("-")}`;

  const clampVisibility = (
    visibility: Record<string, boolean>,
    columns: ColumnDef<TData, any>[]
  ): Record<string, boolean> => {
    const result: Record<string, boolean> = {};
    let count = 0;
    for (const col of columns) {
      const id = (col.id ?? "") as string;
      if (!id) continue;
      const meta: any = (col as any).meta || {};
      const excludedFromCap =
        meta.excludeFromVisibilityCap || meta.hideInVisibilityMenu || id === "actions";
      const wantVisible = visibility[id] ?? true;
      if (excludedFromCap) {
        result[id] = true;
        continue;
      }
      if (wantVisible && count < MAX_VISIBLE_COLUMNS) {
        result[id] = true;
        count++;
      } else {
        result[id] = false;
      }
    }
    for (const key of Object.keys(visibility)) {
      if (!(key in result)) {
        if (visibility[key] && count < MAX_VISIBLE_COLUMNS) {
          result[key] = true;
          count++;
        } else {
          result[key] = false;
        }
      }
    }
    return result;
  };

  const [columnVisibility, _setColumnVisibility] = useState<Record<string, boolean>>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
          const parsedVisibility = JSON.parse(saved);
          const defaultVisibility = Object.fromEntries(
            initialColumns.map((c) => [c.id ?? "", true])
          );
          return clampVisibility({ ...defaultVisibility, ...parsedVisibility }, initialColumns);
        }
      } catch (error) {
        console.warn("Failed to load column visibility from localStorage:", error);
      }
    }
    const allTrue = Object.fromEntries(initialColumns.map((c) => [c.id ?? "", true]));
    return clampVisibility(allTrue, initialColumns);
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(storageKey, JSON.stringify(columnVisibility));
      } catch (error) {
        console.warn("Failed to save column visibility to localStorage:", error);
      }
    }
  }, [columnVisibility, storageKey]);

  useEffect(() => {
    setOrderedColumns(initialColumns);
    _setColumnVisibility((prev) => {
      const defaultVisibility = Object.fromEntries(initialColumns.map((c) => [c.id ?? "", true]));
      return clampVisibility({ ...defaultVisibility, ...prev }, initialColumns);
    });
  }, [initialColumns]);

  const toggleVisibility = (id: string) => {
    _setColumnVisibility((prev) => {
      const isCurrentlyVisible = !!prev[id];
      if (!isCurrentlyVisible) {
        // Trying to show this column; enforce cap
        const visibleCount = Object.values(prev).filter(Boolean).length;
        if (visibleCount >= MAX_VISIBLE_COLUMNS) {
          return prev; // ignore toggle beyond cap
        }
      }
      return { ...prev, [id]: !prev[id] };
    });
  };

  const resetVisibility = () => {
    const clamped = clampVisibility(
      Object.fromEntries(initialColumns.map((c) => [c.id ?? "", true])),
      initialColumns
    );
    _setColumnVisibility(clamped);
  };

  // Public setter that always clamps results
  const setColumnVisibility = (
    next: Record<string, boolean> | ((prev: Record<string, boolean>) => Record<string, boolean>)
  ) => {
    _setColumnVisibility((prev) => {
      const resolved = typeof next === "function" ? (next as any)(prev) : next;
      return clampVisibility(resolved, initialColumns);
    });
  };

  return {
    orderedColumns,
    setOrderedColumns,
    columnVisibility,
    setColumnVisibility,
    toggleVisibility,
    resetVisibility,
  };
}
