import React from "react";
import Image from "next/image";

import editIcon from "../../../../../public/icons/actions/blue-edit.svg";
import deleteIcon from "../../../../../public/icons/actions/red-delete.svg";
import FilterPanel from "../../Filter/Filter";
import PrimaryButton from "../../PrimaryButton/PrimaryButton";
import SearchBar from "../../Searchbar/Searchbar";
import { ColumnVisibilityMenu } from "../components/ColumnVisibilityMenu";

export const TableHeader = ({
  search,
  filter,
  searchPlaceholder,
  filterOptions,
  onSearch,
  onFilter,
  columns,
  columnVisibility,
  toggleVisibility,
  setOrderedColumns,
  resetVisibility,
  showColumnVisibility = true,
  bulkActions = false,
  selectedIds = [],
  onBulkEdit,
  onBulkDelete,
}: any) => (
  <div className="table__header">
    {search && (
      <SearchBar placeholder={searchPlaceholder} onSearch={onSearch} className="w-[400px]" />
    )}
    {filter && <FilterPanel filterOptions={filterOptions} onFilter={onFilter} />}
    {bulkActions && (
      <div className="flex gap-2 flex-wrap">
        <PrimaryButton
          buttonStyle="actions"
          className="text-[#008FE3]"
          onClick={() => onBulkEdit?.(selectedIds)}
        >
          <Image src={editIcon} alt="Edit" width={16} height={16} className="inline" />
          Edit
        </PrimaryButton>
        <PrimaryButton
          buttonStyle="actions"
          className="text-[#EA2340]"
          onClick={() => onBulkDelete?.(selectedIds)}
        >
          <Image src={deleteIcon} alt="Delete" width={16} height={16} className="inline" />
          Delete
        </PrimaryButton>
      </div>
    )}
    {showColumnVisibility && (
      <ColumnVisibilityMenu
        columns={columns}
        visibleColumns={columnVisibility}
        onToggle={toggleVisibility}
        onReorder={setOrderedColumns}
        onReset={resetVisibility}
      />
    )}
  </div>
);
