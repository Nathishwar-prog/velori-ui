"use client";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useId } from "react";
import { useControllableState } from "../../internal/useControllableState.js";
import { cx } from "../../utils/classes.js";
import { Button } from "../actions/Button.js";
import { Checkbox } from "../forms/Checkbox.js";
import { SearchInput } from "../forms/SearchInput.js";
import { Pagination } from "../navigation/Pagination.js";
import { Table } from "./Table.js";
import { TableBody } from "./TableBody.js";
import { TableCaption } from "./TableCaption.js";
import { TableCell } from "./TableCell.js";
import { TableHead } from "./TableHead.js";
import { TableHeader } from "./TableHeader.js";
import { TableRow } from "./TableRow.js";

export interface DataTableColumn<T> {
  id: string;
  header: string;
  value: (row: T) => string | number;
  cell?: (row: T) => ReactNode;
  sortable?: boolean;
}

export interface DataTableSort {
  column: string;
  direction: "asc" | "desc";
}

export interface DataTableProps<T> extends Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> {
  rows: readonly T[];
  columns: readonly DataTableColumn<T>[];
  getRowId: (row: T) => string;
  caption: string;
  filter?: string;
  defaultFilter?: string;
  onFilterChange?: (value: string) => void;
  sort?: DataTableSort | null;
  defaultSort?: DataTableSort | null;
  onSortChange?: (sort: DataTableSort | null) => void;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  pageSize?: number;
  selectable?: boolean;
  selectedKeys?: string[];
  defaultSelectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  emptyText?: string;
}

/** Client-side table for modest datasets, isolated from the default entry. IDs must be unique. */
export function DataTable<T>({
  rows,
  columns,
  getRowId,
  caption,
  filter,
  defaultFilter = "",
  onFilterChange,
  sort,
  defaultSort = null,
  onSortChange,
  page,
  defaultPage = 1,
  onPageChange,
  pageSize = 10,
  selectable = false,
  selectedKeys,
  defaultSelectedKeys = [],
  onSelectionChange,
  emptyText = "No results",
  className,
  ...props
}: DataTableProps<T>) {
  const [query, setQuery] = useControllableState({
    value: filter,
    defaultValue: defaultFilter,
    onChange: onFilterChange,
  });
  const [order, setOrder] = useControllableState({
    value: sort,
    defaultValue: defaultSort,
    onChange: onSortChange,
  });
  const [current, setCurrent] = useControllableState({
    value: page,
    defaultValue: defaultPage,
    onChange: onPageChange,
  });
  const [selected, setSelected] = useControllableState({
    value: selectedKeys,
    defaultValue: defaultSelectedKeys,
    onChange: onSelectionChange,
  });
  const id = useId();
  const filtered = rows.filter((row) =>
    columns.some((col) =>
      String(col.value(row))
        .toLocaleLowerCase()
        .includes(query.toLocaleLowerCase()),
    ),
  );
  const column = columns.find((c) => c.id === order?.column);
  if (column && order)
    filtered.sort((a, b) => {
      const av = column.value(a),
        bv = column.value(b);
      const diff =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv));
      return order.direction === "asc" ? diff : -diff;
    });
  const size = Math.max(1, Math.floor(pageSize));
  const count = Math.max(1, Math.ceil(filtered.length / size));
  const active = Math.min(count, Math.max(1, current));
  const visible = filtered.slice((active - 1) * size, active * size);
  const keys = visible.map(getRowId);
  const all = keys.length > 0 && keys.every((key) => selected.includes(key));
  return (
    <div {...props} className={cx("vl-data-table", className)}>
      <SearchInput
        aria-label={`Filter ${caption}`}
        value={query}
        onValueChange={(value) => {
          setQuery(value);
          setCurrent(1);
        }}
      />
      <div
        className="vl-table-scroll"
        tabIndex={0}
        role="region"
        aria-label={caption}
      >
        <Table id={id}>
          <TableCaption>{caption}</TableCaption>
          <TableHead>
            <TableRow>
              {selectable && (
                <TableHeader>
                  <Checkbox
                    aria-label="Select this page"
                    checked={all}
                    disabled={!keys.length}
                    onChange={() =>
                      setSelected(
                        all
                          ? selected.filter((key) => !keys.includes(key))
                          : [...new Set([...selected, ...keys])],
                      )
                    }
                  />
                </TableHeader>
              )}
              {columns.map((col) => (
                <TableHeader
                  key={col.id}
                  aria-sort={
                    order?.column === col.id
                      ? order.direction === "asc"
                        ? "ascending"
                        : "descending"
                      : undefined
                  }
                >
                  {col.sortable ? (
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setOrder({
                          column: col.id,
                          direction:
                            order?.column === col.id &&
                            order.direction === "asc"
                              ? "desc"
                              : "asc",
                        });
                        setCurrent(1);
                      }}
                    >
                      {col.header}
                      {order?.column === col.id && (
                        <span aria-hidden="true">
                          {order.direction === "asc" ? "↑" : "↓"}
                        </span>
                      )}
                    </Button>
                  ) : (
                    col.header
                  )}
                </TableHeader>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {visible.map((row) => {
              const key = getRowId(row);
              return (
                <TableRow key={key}>
                  {selectable && (
                    <TableCell>
                      <Checkbox
                        aria-label={`Select row ${key}`}
                        checked={selected.includes(key)}
                        onChange={() =>
                          setSelected(
                            selected.includes(key)
                              ? selected.filter((k) => k !== key)
                              : [...selected, key],
                          )
                        }
                      />
                    </TableCell>
                  )}
                  {columns.map((col) => (
                    <TableCell key={col.id}>
                      {col.cell ? col.cell(row) : col.value(row)}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })}
            {!visible.length && (
              <TableRow>
                <TableCell colSpan={columns.length + Number(selectable)}>
                  {emptyText}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <Pagination
        aria-label={`${caption} pagination`}
        page={active}
        pageCount={count}
        onPageChange={setCurrent}
      />
    </div>
  );
}
