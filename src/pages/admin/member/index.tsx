import { type NextPage } from "next";
import SEOHead from "~/components/header/SEOheader";
import AdminLayout from "~/layouts/admin.layout";
import { api } from "~/utils/api";
import { useMemo, useState } from "react";
import { type User } from "@prisma/client";
import Link from "next/link";
import Table from "~/components/table/table";
import Image from "next/image";
import { type ColumnDef } from "@tanstack/react-table";

const AMOUNT_DATA = 10;

const AdminMemberPage: NextPage = () => {
  const [page, setPage] = useState(0);

  const members = api.member.getAll.useQuery(
    { skip: page * AMOUNT_DATA, take: AMOUNT_DATA },
    { keepPreviousData: true }
  );

  const data = useMemo(() => {
    if (!members.data?.data) return [];
    return members.data.data;
  }, [members.data]);

  const columns = useMemo<
    ColumnDef<
      User & {
        _count: {
          Certificates: number;
        };
      },
      string
    >[]
  >(
    () => [
      {
        header: "Gambar",
        accessorKey: "image",
        size: 120,
        cell: (prop) => (
          <div className="relative mx-auto mb-2 h-14 w-14 overflow-hidden rounded-full">
            <Image
              src={prop.getValue() ?? ""}
              alt={prop.row.original.name ?? "profile"}
              fill
            />
          </div>
        ),
      },
      {
        header: "Nama",
        accessorKey: "name",
        cell: (prop) => (
          <div>
            <span className="line-clamp-3">{prop?.getValue()}</span>
          </div>
        ),
      },
      {
        header: "Role",
        accessorKey: "role",
        cell: (prop) => <span>{prop?.getValue()}</span>,
      },
      {
        header: "Aksi",
        accessorKey: "id",
        cell: (prop) => (
          <Link className="underline" href={`/admin/member/${prop.getValue()}`}>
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
            <Table
              columns={columns}
              data={data}
              pageCount={members.data?.count}
              onNextPage={() => setPage((s) => ++s)}
              onPrevPage={() => setPage((s) => --s)}
            />
          </div>
        </div>
      </AdminLayout>
    </>
  );
};

export default AdminMemberPage;
