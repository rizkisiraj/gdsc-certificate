/* eslint-disable react/jsx-key */
import {
  Table as ReactTable,
  type PaginationState,
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  type ColumnDef,
  flexRender,
} from "@tanstack/react-table";
import React from "react";

type Props<C extends object, D> = {
  className?: string;
  onNextPage?: () => void;
  onPrevPage?: () => void;

  pageCount?: number;
  readonly data: C[];
  readonly columns: ColumnDef<C, D>[];
};

function Table<T extends object, D>({
  data,
  columns,
  pageCount = -1,
  onNextPage,
  onPrevPage,
}: Props<T, D>) {
  const [{ pageIndex, pageSize }, setPagination] =
    React.useState<PaginationState>({
      pageIndex: 0,
      pageSize: 10,
    });

  const pagination = React.useMemo(
    () => ({
      pageIndex,
      pageSize,
    }),
    [pageIndex, pageSize]
  );

  const table = useReactTable({
    data: data ?? [],
    columns,

    state: {
      pagination,
    },
    pageCount,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),

    manualPagination: true,
    // getPaginationRowModel: getPaginationRowModel(),
    //
    debugTable: true,
  });

  return (
    <div className="flex w-full flex-col">
      <table>
        <thead className="rounded-lg bg-sky-300">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <th key={header.id} colSpan={header.colSpan}>
                    {header.isPlaceholder ? null : (
                      <div className="py-3">
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                      </div>
                    )}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>

        <tbody className="bg-white">
          {table.getRowModel().rows.map((row) => {
            return (
              <tr key={row.id} className="odd:bg-slate-100">
                {row.getVisibleCells().map((cell) => {
                  return (
                    <td key={cell.id} className="p-2">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="mx-auto mt-4 flex items-center gap-2">
        <button
          className="rounded border p-1"
          onClick={() => {
            onPrevPage && onPrevPage();
            table.previousPage();
          }}
          disabled={!table.getCanPreviousPage()}
        >
          {"<-sebelumnya"}
        </button>
        <button
          className="rounded border p-1"
          onClick={() => {
            onNextPage && onNextPage();
            table.nextPage();
          }}
          disabled={!table.getCanNextPage()}
        >
          {"berikutnya->"}
        </button>

        <span className="flex items-center gap-1">
          <div>Page</div>
          <strong>
            {table.getState().pagination.pageIndex + 1} of{" "}
            {table.getPageCount()}
          </strong>
        </span>
        <span className="flex items-center gap-1">
          | Go to page:
          <input
            type="number"
            defaultValue={table.getState().pagination.pageIndex + 1}
            onChange={(e) => {
              const page = e.target.value ? Number(e.target.value) - 1 : 0;
              table.setPageIndex(page);
            }}
            className="w-16 rounded border p-1"
          />
        </span>
      </div>
    </div>
  );
}

export default Table;
