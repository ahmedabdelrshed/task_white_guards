import React, { useMemo } from "react";
import Image from "next/image";

import dragIcon from "@/../public/icons/table/Drag.svg";

export function useRowSelectionColumns<TData>(orderedColumns: any[], enableRowSelection: boolean) {
  const columnsWithSelection = useMemo(() => {
    if (!enableRowSelection || orderedColumns.length === 0) return orderedColumns;

    const firstColumn = orderedColumns[0];
    const modifiedFirstColumn = {
      ...firstColumn,
      header: (props: any) => {
        const { table } = props;
        const isAllSelected = table.getIsAllPageRowsSelected();

        return (
          <div className="flex items-center gap-1">
            <input
              type="checkbox"
              checked={isAllSelected}
              onChange={(e) => {
                table.toggleAllPageRowsSelected(e.target.checked);
              }}
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              className="table-checkbox"
            />
            <Image
              src={dragIcon}
              alt="drag"
              width={16}
              height={16}
              className="drag-icon dark:invert"
            />
            {typeof firstColumn.header === "function"
              ? firstColumn.header(props)
              : firstColumn.header}
          </div>
        );
      },
      cell: (props: any) => (
        <div className="flex items-center gap-1">
          <input
            type="checkbox"
            checked={props.row.getIsSelected()}
            onChange={(e) => {
              props.row.toggleSelected(e.target.checked);
            }}
            onClick={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            className="table-checkbox table-checkbox--first-cell"
          />
          <span className="cell-content">
            {typeof firstColumn.cell === "function" ? firstColumn.cell(props) : props.getValue()}
          </span>
        </div>
      ),
    };

    return [modifiedFirstColumn, ...orderedColumns.slice(1)];
  }, [enableRowSelection, orderedColumns]);

  return columnsWithSelection;
}
