import { type NextPage } from "next";
import SEOHead from "~/components/header/SEOheader";
import AdminLayout from "~/layouts/admin.layout";
import { api } from "~/utils/api";
import { useMemo, useState } from "react";
import { type Event } from "@prisma/client";
import printToLocalDate from "~/libs/dateFormater";
import Link from "next/link";
import Table from "~/components/table/table";
import { type ColumnDef } from "@tanstack/react-table";

const AMOUNT_DATA = 10;

const AdminEventPage: NextPage = () => {
  const [page, setPage] = useState(0);

  const event = api.event.getAll.useQuery(
    { skip: page * AMOUNT_DATA, take: AMOUNT_DATA },
    { keepPreviousData: true }
  );

  const data = useMemo(() => {
    if (!event.data?.data) return [];
    return event.data.data;
  }, [event.data]);

  const columns = useMemo<
    ColumnDef<
      Event & {
        _count: {
          Certificates: number;
        };
      },
      string | Date
    >[]
  >(
    () => [
      {
        header: "Judul",
        accessorKey: "name",
        cell: (prop) => (
          <div>
            <span className="line-clamp-3">{prop?.getValue() as string}</span>
          </div>
        ),
      },
      {
        header: "Deskripsi",
        accessorKey: "description",
        cell: (prop) => (
          <div
            className="line-clamp-3"
            dangerouslySetInnerHTML={{ __html: prop?.getValue() as string }}
          ></div>
        ),
      },
      {
        header: "Lokasi",
        accessorKey: "location",
        cell: (prop) => <span>{prop?.getValue() as string}</span>,
      },
      {
        header: "Waktu",
        accessorKey: "time",
        cell: (prop) => (
          <span>
            {printToLocalDate((prop?.getValue() as Date) ?? new Date())}
          </span>
        ),
      },
      {
        header: "Sertifikat",
        accessorKey: "_count",
        cell: (prop) => <span>{prop?.row.original._count.Certificates}</span>,
      },
      {
        header: "Aksi",
        accessorKey: "id",
        cell: (prop) => (
          <Link
            className="underline"
            href={`/event/${prop?.getValue() as string}`}
          >
            Detail
          </Link>
        ),
      },
    ],
    []
  );

  return (
    <>
      <AdminLayout>
        <SEOHead />

        <div className="flex min-h-[80vh] w-full flex-col items-center justify-center gap-y-2 ">
          <div className="mt-5 flex w-full grow flex-col">
            <div className="mb-4 flex justify-end">
              <Link href="/admin/event/tambah">
                <button type="button" className="underline">
                  + Acara
                </button>
              </Link>
            </div>

            <Table
              columns={columns}
              data={data}
              pageCount={event.data?.count}
              onNextPage={() => setPage((s) => ++s)}
              onPrevPage={() => setPage((s) => --s)}
            />
          </div>
        </div>
      </AdminLayout>
    </>
  );
};

export default AdminEventPage;
