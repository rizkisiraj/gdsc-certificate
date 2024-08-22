import { type NextPage } from "next";
import SEOHead from "~/components/header/SEOheader";
import AdminLayout from "~/layouts/admin.layout";
import { api } from "~/utils/api";
import { type FormEventHandler, useState, useMemo } from "react";
import Select, { type SingleValue } from "react-select";

import QRCode from "react-qr-code";

const AdminCertificateClaimPage: NextPage = () => {
  const allEvent = api.event.getAllIdAndName.useQuery();
  const [eventId, setEventId] = useState<
    SingleValue<{
      label: string | null;
      value: string;
    } | null>
  >(null);

  const event = api.event.getById.useQuery(
    { id: String(eventId?.value) },
    { enabled: eventId != null }
  );

  const eventToggleClaim = api.event.toggleClaim.useMutation({
    onSuccess() {
      void event.refetch();
    },
  });

  const eventOptionMemo = useMemo(() => {
    if (allEvent.data == null) return [];
    return allEvent.data.map((m) => ({ label: m.name, value: m.id }));
  }, [allEvent.data]);

  const onSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    eventToggleClaim.mutate({ id: String(eventId?.value) });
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
              <div>
                <label>
                  <span>Acara</span>
                  <Select
                    options={eventOptionMemo}
                    onChange={(e) => setEventId(e)}
                    name="event_id"
                    required
                  />
                </label>
              </div>

              <button type="submit" className="mx-auto w-fit underline">
                {event.isSuccess
                  ? event.data.isClaimEnable
                    ? "Tutup QR"
                    : "Aktifkan QR"
                  : "Pilih Acara"}
              </button>
            </form>

            {event.isSuccess && (
              <div className="mt-12 flex justify-center">
                {eventId != null && (
                  <QRCode className="h-96 w-96" value={`${eventId.value}`} />
                )}
              </div>
            )}

            {event.isSuccess && (
              <div className="mt-10 flex justify-center text-2xl font-semibold">
                {event.data.isClaimEnable ? (
                  <span className="text-green-500">
                    Pindai untuk mendapatkan sertifikat.
                  </span>
                ) : (
                  <span className="text-red-400">QR Belum diaktifkan</span>
                )}
              </div>
            )}
          </div>
        </div>
      </AdminLayout>
    </>
  );
};

export default AdminCertificateClaimPage;
