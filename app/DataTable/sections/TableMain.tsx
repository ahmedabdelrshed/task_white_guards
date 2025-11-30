import { closestCenter, DndContext } from "@dnd-kit/core";
import { arrayMove, horizontalListSortingStrategy, SortableContext } from "@dnd-kit/sortable";
import { flexRender } from "@tanstack/react-table";
import Image from "next/image";

import dragIcon from "@/../public/icons/table/Drag.svg";
import { DraggableHeader } from "./DraggableHeader";

export const TableMain = ({ table, orderedColumns, setOrderedColumns, onRowClick }: any) => (
  <div className="table__main">
    <DndContext
      collisionDetection={closestCenter}
      onDragEnd={({ active, over }) => {
        if (!over || active.id === over.id) return;
        const oldIndex = orderedColumns.findIndex((c: any) => c.id === active.id);
        const newIndex = orderedColumns.findIndex((c: any) => c.id === over.id);
        setOrderedColumns(arrayMove(orderedColumns, oldIndex, newIndex));
      }}
    >
      <SortableContext
        items={orderedColumns
          .filter((c: any) => !(c?.meta?.draggable === false))
          .map((c: any) => c.id)
          .filter((id: any): id is string => !!id)}
        strategy={horizontalListSortingStrategy}
      >
        <table className="table__table">
          <thead className="table__thead">
            <tr>
              {table.getHeaderGroups()[0].headers.map((header: any) => {
                if (!header.column.getIsVisible()) return null;
                const meta = header.column.columnDef.meta || {};
                const isStickyRight = meta.fixed === "right";
                const classes = `header ${orderedColumns[0]?.id === header.column.id ? "header--first" : ""}`;
                if (meta.draggable === false) {
                  return (
                    <th
                      key={header.id}
                      className={`table__th ${isStickyRight ? "table__th--sticky-right" : ""}`}
                      style={
                        isStickyRight
                          ? { width: 50, minWidth: 50, maxWidth: 50, overflow: "visible" }
                          : undefined
                      }
                    >
                      <div className={classes}>
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </div>
                    </th>
                  );
                }
                return (
                  <DraggableHeader key={header.id} id={header.column.id}>
                    <div className={classes}>
                      {orderedColumns[0]?.id === header.column.id ? (
                        <>{flexRender(header.column.columnDef.header, header.getContext())}</>
                      ) : (
                        <>
                          <Image
                            src={dragIcon}
                            alt="drag"
                            width={16}
                            height={16}
                            className="drag-icon dark:invert"
                          />
                          <div className="table__th__title">
                            {flexRender(header.column.columnDef.header, header.getContext())}
                          </div>
                        </>
                      )}
                    </div>
                  </DraggableHeader>
                );
              })}
            </tr>
          </thead>
          <tbody className="table__tbody">
            {table.getRowModel().rows.map((row: any) => (
              <tr
                key={row.id}
                className={`table__row ${onRowClick ? "cursor-pointer" : ""}`}
                onClick={(e) => {
                  if (!onRowClick) return;
                  const target = e.target as HTMLElement;
                  // Ignore clicks on interactive elements
                  if (
                    target.closest(
                      'button, a, input, textarea, select, label, [role="button"], [data-stop-row-click]'
                    )
                  ) {
                    return;
                  }
                  onRowClick(row.original);
                }}
              >
                {row.getVisibleCells().map((cell: any) => {
                  const meta = cell.column.columnDef.meta || {};
                  const isStickyRight = meta.fixed === "right";
                  return (
                    <td
                      key={cell.id}
                      className={`table__cell ${isStickyRight ? "table__cell--sticky-right" : ""}`}
                      style={
                        isStickyRight
                          ? { width: 50, minWidth: 50, maxWidth: 50, overflow: "visible" }
                          : undefined
                      }
                    >
                      <div
                        className="cell-content"
                        style={isStickyRight ? { overflow: "visible" } : undefined}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </SortableContext>
    </DndContext>
  </div>
);
