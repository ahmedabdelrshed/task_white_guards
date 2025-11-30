"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Eye, MoreHorizontal, Plus } from "lucide-react";

import { Popover, PopoverContent, PopoverTrigger } from "@/assets/components/ui/popover";
import PrimaryButton from "../PrimaryButton/PrimaryButton";
import { TableSkeleton } from "./components/DataTableSkeleton";
import { useDraggableColumns } from "./components/useDraggableColumns";
import { KanbanToggle } from "./sections/KanabnToggle";
import { TableHeader } from "./sections/TableHeader";
import { TableMain } from "./sections/TableMain";
import { TablePagination } from "./sections/TablePagination";
import { TableTabs } from "./sections/TableTabs";
import { useRowSelectionColumns } from "./useRowSelectionColumns";
import { useTableLogic } from "./useTableLogic";

import "./data-table.scss";

import Kanban from "@/assets/components/Kanban/Kanban";
import type { KanbanColumn } from "@/assets/components/Kanban/kanbanTypes";

export function DataTable({
  columns,
  data,
  tabs = [],
  tabRenderers,
  tabFilterOptions,
  kanbanView = false,
  kanbanColumns,
  search = true,
  filter = true,
  enableRowSelection = true,
  showColumnVisibility = true,
  initialPageSize = 10,
  searchPlaceholder = "Search...",
  title,
  filterOptions,
  button,
  exportButton,
  onExport = () => {},
  importButton,
  onImport = () => {},
  onButtonClick = () => {},
  onSelectionChange,
  onTabChange = () => {},
  actionsMenuOptions,
  onRowClick,
  loading,
  view: showEyeColumn,
  onEyeClick,
  onBulkEdit,
  onBulkDelete,
  paginationProps,
  // New props for permissions tab action buttons
  permissionsDirty = false,
  onPermissionsCancel,
  onPermissionsSave,
}: any) {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(tabs[0]?.value || "");
  const [displayMode, setDisplayMode] = useState<"table" | "kanban">("table");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    onTabChange(value);
  };

  const eyeColumn = useMemo(() => {
    if (!showEyeColumn) return [];
    return [
      {
        id: "eye",
        header: "",
        meta: {
          fixed: "right",
          draggable: false,
          hideInVisibilityMenu: true,
          excludeFromVisibilityCap: true,
        },
        cell: ({ row }: { row: { original: unknown } }) => (
          <div className="flex items-center justify-end ">
            <button
              className="p-1 rounded cursor-pointer table-eye-btn"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEyeClick?.(row.original);
              }}
              onMouseDown={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              data-stop-row-click
              aria-label="View"
              title="View"
            >
              <Eye size={18} />
            </button>
          </div>
        ),
      },
    ];
  }, [showEyeColumn, onEyeClick]);
  const actionsColumn = useMemo(() => {
    if (!actionsMenuOptions || actionsMenuOptions.length === 0) return [];
    return [
      {
        id: "actions",
        header: "",
        meta: {
          fixed: "right",
          draggable: false,
          hideInVisibilityMenu: true,
          excludeFromVisibilityCap: true,
        },
        cell: ({ row }: { row: { original: unknown } }) => (
          <div className="flex items-center justify-end ">
            <Popover>
              <PopoverTrigger asChild>
                <button
                  className="p-1 rounded cursor-pointer"
                  type="button"
                  onClick={(e) => e.stopPropagation()}
                  onMouseDown={(e) => e.stopPropagation()}
                  onPointerDown={(e) => e.stopPropagation()}
                  data-stop-row-click
                >
                  <MoreHorizontal size={18} />
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="end"
                sideOffset={6}
                className="w-40 table-popover-content border rounded-md shadow-md bg-[var(--table-body-bg)] border-[var(--table-border)]"
              >
                {actionsMenuOptions.map(
                  (opt: { label: string; onClick?: (row: unknown) => void }, idx: number) => (
                    <button
                      key={idx}
                      type="button"
                      className="menu-item w-full text-left"
                      onClick={() => opt.onClick?.(row.original)}
                    >
                      <span className={`menu-item__label ${opt.label}`}>{opt.label}</span>
                    </button>
                  )
                )}
              </PopoverContent>
            </Popover>
          </div>
        ),
      },
    ];
  }, [actionsMenuOptions]);
  const baseColumns = useMemo(
    () => [...columns, ...eyeColumn, ...actionsColumn],
    [columns, actionsColumn, eyeColumn]
  );

  const {
    orderedColumns,
    setOrderedColumns,
    columnVisibility,
    setColumnVisibility,
    toggleVisibility,
    resetVisibility,
  } = useDraggableColumns(baseColumns);

  const columnsWithSelection = useRowSelectionColumns(orderedColumns, enableRowSelection);

  const tableLogic = useTableLogic({
    data,
    columns: columnsWithSelection,
    columnVisibility,
    setColumnVisibility,
    initialPageSize,
    enableRowSelection,
    onSelectionChange,
  });

  const handleSearch = useCallback(
    (term: string) => tableLogic.setGlobalFilter(term),
    [tableLogic]
  );
  const handleFilter = useCallback(
    (filters: Record<string, unknown>) => {
      const formatted = Object.entries(filters)
        .filter(([, v]) => v !== "" && v != null)
        .map(([key, val]) => ({ id: key, value: val }));
      tableLogic.setColumnFilters(formatted);
    },
    [tableLogic]
  );

  const effectiveFilterOptions = useMemo(() => {
    if (tabFilterOptions && activeTab && tabFilterOptions[activeTab])
      return tabFilterOptions[activeTab];
    return filterOptions;
  }, [tabFilterOptions, activeTab, filterOptions]);

  const effectiveFilterEnabled = useMemo(() => {
    if (
      tabFilterOptions &&
      activeTab &&
      Object.prototype.hasOwnProperty.call(tabFilterOptions, activeTab)
    ) {
      const opts = tabFilterOptions[activeTab];
      return Array.isArray(opts) ? opts.length > 0 : !!opts;
    }
    return !!filter;
  }, [tabFilterOptions, activeTab, filter]);

  const effectiveLoading = typeof loading === "boolean" ? loading : isLoading;
  if (effectiveLoading) return <TableSkeleton columns={columns.length} rows={10} />;
  const selectedIds = (tableLogic?.table?.getSelectedRowModel?.().rows || [])
    .map((r: unknown) => (r as { original?: { id?: unknown } })?.original?.id)
    .filter((id: unknown) => id !== undefined && id !== null);

  return (
    <div className="table">
      {button && (
        <div className="flex justify-between  ">
          <h2 className="table__title">{title}</h2>
          <PrimaryButton onClick={onButtonClick} buttonStyle="submit" className="add-button">
            <Plus />
            {button}
          </PrimaryButton>
        </div>
      )}
      {!button && title && <h2 className="table__title">{title}</h2>}
      {kanbanView && (
        <div className="flex justify-between flex-wrap gap-2">
          <KanbanToggle value={displayMode} onChange={setDisplayMode} />
          <TableHeader
            search={search}
            filter={effectiveFilterEnabled}
            searchPlaceholder={searchPlaceholder}
            filterOptions={effectiveFilterOptions}
            onSearch={handleSearch}
            onFilter={handleFilter}
            columns={orderedColumns}
            columnVisibility={columnVisibility}
            toggleVisibility={toggleVisibility}
            setOrderedColumns={setOrderedColumns}
            resetVisibility={resetVisibility}
            showColumnVisibility={showColumnVisibility}
            bulkActions={selectedIds.length > 0}
            selectedIds={selectedIds}
            onBulkEdit={onBulkEdit}
            onBulkDelete={onBulkDelete}
          />
        </div>
      )}
      {!kanbanView && (
        <div className="flex justify-between flex-wrap gap-1">
          <TableHeader
            search={search}
            filter={effectiveFilterEnabled}
            searchPlaceholder={searchPlaceholder}
            filterOptions={effectiveFilterOptions}
            onSearch={handleSearch}
            onFilter={handleFilter}
            columns={orderedColumns}
            columnVisibility={columnVisibility}
            toggleVisibility={toggleVisibility}
            setOrderedColumns={setOrderedColumns}
            resetVisibility={resetVisibility}
            showColumnVisibility={showColumnVisibility}
            bulkActions={selectedIds.length > 0}
            selectedIds={selectedIds}
            onBulkEdit={onBulkEdit}
            onBulkDelete={onBulkDelete}
          />
          {activeTab === "permissions" ? (
            <div className="flex gap-2 cancel-save-buttons">
              <PrimaryButton
                buttonStyle="cancel"
                disabled={!permissionsDirty}
                onClick={() => permissionsDirty && onPermissionsCancel?.()}
                className="btn-width"
              >
                Cancel
              </PrimaryButton>
              <PrimaryButton
                buttonStyle="submit"
                disabled={!permissionsDirty}
                onClick={() => permissionsDirty && onPermissionsSave?.()}
                className="btn-width"
              >
                Save
              </PrimaryButton>
            </div>
          ) : (
            (exportButton || importButton) && (
              <div className="flex gap-2">
                {exportButton && (
                  <PrimaryButton onClick={onExport} buttonStyle="export">
                    {exportButton}
                  </PrimaryButton>
                )}
                {importButton && (
                  <PrimaryButton onClick={onImport} buttonStyle="import">
                    {importButton}
                  </PrimaryButton>
                )}
              </div>
            )
          )}
        </div>
      )}

      <TableTabs tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} />

      {kanbanView && displayMode === "kanban" && kanbanColumns ? (
        <Kanban columns={kanbanColumns as KanbanColumn[]} />
      ) : (
        <>
          {/* If a tabRenderer exists for the current active tab render it here instead of the main table */}
          {tabRenderers && tabRenderers[activeTab] ? (
            <div className="table__tab-content">{tabRenderers[activeTab]()}</div>
          ) : (
            <>
              <TableMain
                table={tableLogic.table}
                orderedColumns={orderedColumns}
                setOrderedColumns={setOrderedColumns}
                onRowClick={onRowClick}
              />
              <TablePagination
                table={tableLogic.table}
                totalItems={data.length}
                externalPagination={paginationProps}
              />
            </>
          )}
        </>
      )}
    </div>
  );
}
