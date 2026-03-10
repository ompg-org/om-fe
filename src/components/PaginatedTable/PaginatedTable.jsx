import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import {
  ArrowLongDownIcon,
  ArrowLongUpIcon,
} from "@heroicons/react/24/outline";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import clsx from "clsx";

import { Button } from "@/components";

import "./style.css";

const PaginatedTable = (props) => {
  const { columns, getTableData, ...rest } = props;
  const [data, setData] = useState([]);
  const [count, setCount] = useState(0);
  const location = useLocation();
  const [pagination, setPagination] = useState({
    pageSize: 10,
    pageIndex: 0,
  });

  useEffect(() => {
    const { pageIndex, pageSize } = pagination;
    // onPaginationChange({ offset: pageIndex * pageSize, limit: pageSize });
    getTableData({ offset: pageIndex * pageSize, limit: pageSize }).then(
      (res) => {
        setData(res.data.results);
        setCount(res.data.count);
      }
    );
  }, [pagination, location.key]);

  const table = useReactTable({
    data: data ?? [],
    columns: columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getRowId: (row) => row.id, //good to have guaranteed unique row ids/keys for rendering
    manualPagination: true,
    state: { pagination },
    onPaginationChange: setPagination,
    rowCount: count,
    ...rest,
  });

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
          {table.getRowModel().rows.map((row) => (
            <Row key={row.id} row={row} />
          ))}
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
      <div className="h-2" />
      {count ? (
        <div className="flex items-center justify-center gap-2">
          <Button
            className="rounded border p-1"
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
          >
            {"<<"}
          </Button>
          <Button
            className="rounded border p-1"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            {"<"}
          </Button>
          <Button
            className="rounded border p-1"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            {">"}
          </Button>
          <Button
            className="rounded border p-1"
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
          >
            {">>"}
          </Button>
          <span className="flex items-center gap-1">
            <div>Page</div>
            <strong>
              {table.getState().pagination.pageIndex + 1} of{" "}
              {table.getPageCount()}
            </strong>
          </span>
          <select
            className="block rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
            value={table.getState().pagination.pageSize}
            onChange={(e) => {
              table.setPageSize(Number(e.target.value));
            }}
          >
            {[10, 20, 30, 40, 50].map((pageSize) => (
              <option key={pageSize} value={pageSize}>
                Show {pageSize}
              </option>
            ))}
          </select>
          <span className="flex items-center gap-1">
            <div>Total:</div>
            <strong>{count}</strong>
          </span>
        </div>
      ) : (
        <div className="text-center opacity-30">No data to display</div>
      )}
    </>
  );
};

export default PaginatedTable;
