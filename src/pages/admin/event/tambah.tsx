import { type NextPage } from "next";
import SEOHead from "~/components/header/SEOheader";
import AdminLayout from "~/layouts/admin.layout";
import { api } from "~/utils/api";
import { type FormEventHandler, useState } from "react";

import dynamic from "next/dynamic";
import { Input } from "~/components/form/form";
import { useRouter } from "next/router";
const RichTextEditor = dynamic(
  () => import("~/components/editor/custom.editor"),
  { ssr: false }
);

const AdminEvenTambahtPage: NextPage = () => {
  const router = useRouter();
  const [value, setValue] = useState("");
  const createEvent = api.event.create.useMutation();
  const onSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    createEvent
      .mutateAsync({
        name: String(form.get("event_name")),
        location: String(form.get("location")),
        time: String(form.get("time")),
        description: value,
      })
      .then(() => {
        alert("berhasil");
        void router.push("/admin/event/");
      })
      .catch((e) => {
        console.error(e);
        alert("gagal");
      });
  };

  return (
    <>
      <AdminLayout>
        <SEOHead />

        <div className="flex min-h-[80vh] w-full flex-col items-center justify-center gap-y-2 ">
          <div className="mt-5 flex w-full grow flex-col">
            <form
              onSubmit={onSubmit}
              method="post"
              className="flex flex-col gap-y-2"
            >
              <Input label={"Nama Acara"} name={"event_name"} type={"text"} />
              <Input label={"Lokasi"} name={"location"} type={"text"} />
              <Input label={"Time"} name={"time"} type={"datetime-local"} />
              <div>
                <label>
                  <span>Deskripsi</span>
                  <RichTextEditor onChange={setValue} />
                </label>
              </div>
              <button type="submit" className="mx-auto w-fit underline">
                Tambah
              </button>
            </form>
          </div>
        </div>
      </AdminLayout>
    </>
  );
};

export default AdminEvenTambahtPage;
