import React, { useEffect, useState } from "react";
import { useDrag, useDrop } from "react-dnd";

import {
  ArrowLongDownIcon,
  ArrowLongUpIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import clsx from "clsx";

import "./style.css";

const booleanOptions = {
  true: "Yes",
  false: "No",
};

const Table = (props) => {
  const { columns, rows, draggable = false, onRowsDataChange, ...rest } = props;
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(rows);
  }, [rows]);

  const table = useReactTable({
    data: data,
    columns: columns.map((column) => ({
      accessorKey: column.key,
      header: column.header,
      enableSorting: column.sort !== false,
      cell: (info) =>
        typeof info.getValue() === "boolean"
          ? booleanOptions[info.getValue()]
          : info.getValue(),
    })),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getRowId: (row) => row.id, //good to have guaranteed unique row ids/keys for rendering
    ...rest,
  });

  const reorderRow = (draggedRowIndex, targetRowIndex) => {
    data.splice(targetRowIndex, 0, data.splice(draggedRowIndex, 1)[0]);
    setData([...data]);
    onRowsDataChange && onRowsDataChange([...data]);
  };

  const DraggableRow = ({ row, reorderRow }) => {
    const [, dropRef] = useDrop({
      accept: "row",
      drop: (draggedRow) => reorderRow(draggedRow.index, row.index),
    });

    const [{ isDragging }, dragRef, previewRef] = useDrag({
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
      item: () => row,
      type: "row",
    });

    return (
      <tr
        ref={previewRef} //previewRef could go here
        style={{ opacity: isDragging ? 0.5 : 1 }}
        className="bg-gray-50"
      >
        <td ref={dropRef}>
          <button ref={dragRef} className="flex items-center">
            <Bars3Icon className="h-5 w-5" />
          </button>
        </td>
        {row.getVisibleCells().map((cell) => (
          <td
            key={cell.id}
            className="py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-3"
          >
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </td>
        ))}
      </tr>
    );
  };

  const Row = ({ row }) => {
    return (
      <tr className="bg-gray-50">
        {row.getVisibleCells().map((cell) => (
          <td
            key={cell.id}
            className="py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-3"
          >
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </td>
        ))}
      </tr>
    );
  };

  return (
    <>
      <table className="min-w-full divide-y divide-gray-300">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {draggable && <th />}
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  colSpan={header.colSpan}
                  onClick={header.column.getToggleSortingHandler()}
                  className={clsx(
                    "px-3 py-3.5 text-left text-sm font-semibold text-gray-900",
                    header.column.getCanSort() && "cursor-pointer"
                  )}
                >
                  {header.isPlaceholder ? null : (
                    <div className="flex items-center">
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {{
                        asc: <ArrowLongUpIcon className="h-4 w-4" />,
                        desc: <ArrowLongDownIcon className="h-4 w-4" />,
                      }[header.column.getIsSorted()] ?? null}
                    </div>
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {draggable
            ? table
                .getRowModel()
                .rows.map((row) => (
                  <DraggableRow
                    key={row.id}
                    row={row}
                    reorderRow={reorderRow}
                  />
                ))
            : table
                .getRowModel()
                .rows.map((row) => <Row key={row.id} row={row} />)}
        </tbody>
        <tfoot>
          {table.getFooterGroups().map((footerGroup) => (
            <tr key={footerGroup.id}>
              {footerGroup.headers.map((header) => (
                <th key={header.id} colSpan={header.colSpan}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.footer,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </tfoot>
      </table>
    </>
  );
};

export default Table;
