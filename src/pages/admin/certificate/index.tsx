// @ts-nocheck

import { type NextPage } from "next";
import SEOHead from "~/components/header/SEOheader";
import AdminLayout from "~/layouts/admin.layout";
import { api } from "~/utils/api";
import { useMemo, useState } from "react";
import { type Certificate } from "@prisma/client";
import printToLocalDate from "~/libs/dateFormater";
import Link from "next/link";
import Table from "~/components/table/table";
import { type ColumnDef } from "@tanstack/react-table";

const AMOUNT_DATA = 10;

const AdminCertificatePage: NextPage = () => {
  const [page, setPage] = useState(0);

  const certificates = api.certificate.getAll.useQuery(
    { skip: page * AMOUNT_DATA, take: AMOUNT_DATA },
    { keepPreviousData: true }
  );

  const data = useMemo(() => {
    if (!certificates.data?.data) return [];
    return certificates.data.data;
  }, [certificates.data]);

  const columns = useMemo<
    ColumnDef<
      Certificate & {
        User: {
          name: string | null;
        };
        Event: {
          name: string;
        };
      },
      string | Date
    >[]
  >(
    () => [
      {
        header: "ID",
        accessorKey: "id",
        accessorFn: '',
        cell: (prop) => (
          <div>
            <span className="line-clamp-2">{prop?.getValue() as string}</span>
          </div>
        ),
      },
      {
        header: "Nama",
        accessorKey: "name",
        cell: (prop) => (
          <div>
            <span className="line-clamp-2">{prop?.getValue() as string}</span>
          </div>
        ),
      },
      {
        header: "Acara",
        accessorKey: "Event",
        cell: (prop) => <span className="line-clamp-2">{prop?.row.original.Event.name}</span>,
      },
      {
        header: "Member",
        accessorKey: "User",
        cell: (prop) => <span>{prop?.row.original.User ? prop?.row.original.User.name : "Not Claimed"}</span>,
      },
      {
        header: "Valid hingga",
        accessorKey: "validUntil",
        cell: (prop) => (
          <span>
            {prop?.getValue()
              ? printToLocalDate(prop?.getValue() as Date)
              : "Selamanya"}
          </span>
        ),
      },
      {
        header: "Aksi",
        accessorKey: "id",
        id: "aksi",
        cell: (prop) => (
          <Link
            className="underline"
            href={`/admin/certificate/${prop.getValue() as string}`}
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
              <Link href="/admin/certificate/tambah">
                <button type="button" className="underline">
                  + Sertifikat
                </button>
              </Link>
            </div>

            {certificates.isSuccess && (
              <Table
                columns={columns}
                data={data}
                pageCount={certificates.data?.count}
                onNextPage={() => setPage((s) => ++s)}
                onPrevPage={() => setPage((s) => --s)}
              />
            )}
          </div>
        </div>
      </AdminLayout>
    </>
  );
};

export default AdminCertificatePage;
