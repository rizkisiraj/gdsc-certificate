// @ts-nocheck

import { type NextPage } from "next";
import SEOHead from "~/components/header/SEOheader";
import UserLayout from "~/layouts/user.layout";
import { api } from "~/utils/api";
import { useMemo, useState } from "react";
import { type Certificate, type Event, type User } from "@prisma/client";
import printToLocalDate from "~/libs/dateFormater";
import Link from "next/link";
import Table from "~/components/table/table";
import { type ColumnDef } from "@tanstack/react-table";

const AMOUNT_DATA = 10;

const MeCertificatePage: NextPage = () => {
  const [page, setPage] = useState(0);
  const certificates = api.certificate.getOwnCertificate.useQuery(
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
        User: User;
        Event: Event;
      },
      string | Date
    >[]
  >(
    () => [
      {
        header: "ID",
        accessorKey: "id",
        cell: (prop) => (
          <div>
            <span className="line-clamp-3">{prop?.getValue() as string}</span>
          </div>
        ),
      },
      {
        header: "Deskripsi",
        accessorKey: "name",
        cell: (prop) => (
          <div>
            <span className="line-clamp-3">{prop?.getValue() as string}</span>
          </div>
        ),
      },
      {
        header: "Acara",
        accessorKey: "Event",
        cell: (prop) => <span className="line-clamp-3">{prop?.row.original.Event.name}</span>,
      },
      {
        header: "Diperoleh Pada",
        accessorKey: "createdAt",
        cell: (prop) => (
          <span>
            {prop?.getValue()
              ? printToLocalDate(prop?.getValue() as Date)
              : "-"}
          </span>
        ),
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
            href={`/certificate/${prop?.getValue() as string}`}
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
      <UserLayout>
        <SEOHead />

        <div className="flex min-h-[80vh] w-full flex-col items-center justify-center gap-y-2 ">
          <div className="mt-5 flex w-full grow flex-col">
            <div className="mb-4 mr-6 flex justify-end">
              <Link href="/me/certificate/claim">
                <button type="button" className="underline">
                  + Klaim
                </button>
              </Link>
            </div>

            <Table
              columns={columns}
              data={data}
              pageCount={certificates.data?.count}
              onNextPage={() => setPage((s) => ++s)}
              onPrevPage={() => setPage((s) => --s)}
            />
          </div>
        </div>
      </UserLayout>
    </>
  );
};

export default MeCertificatePage;
