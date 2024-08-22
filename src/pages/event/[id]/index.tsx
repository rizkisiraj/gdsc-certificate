import { type NextPage } from "next";
import SEOHead from "~/components/header/SEOheader";
import MainLayout from "~/layouts/main.layout";
import { api } from "~/utils/api";
import Loading from "~/components/loading/loading";
import ErrorDefault from "~/components/error/error";
import { useRouter } from "next/router";
import printToLocalDate from "~/libs/dateFormater";

const EventDetail: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;

  const event = api.event.getById.useQuery(
    { id: String(id) },
    { enabled: id != null }
  );

  return (
    <>
      <MainLayout>
        <SEOHead />

        <div className="flex min-h-[80vh] w-full flex-col gap-y-4">
          {event.isLoading && <Loading />}
          {event.isError && <ErrorDefault />}

          {event.isSuccess && (
            <div className="mt-5">
              <h1 className="font-semibold">{event.data.name}</h1>
              <span className="text-base">
                {printToLocalDate(event.data.time ?? event.data.createdAt)} -{" "}
                {event.data._count.Certificates} Peserta
              </span>

              <div
                className="mt-4 text-sm"
                dangerouslySetInnerHTML={{
                  __html: event.data.description ?? "Tidak Ada deskripsi",
                }}
              ></div>
            </div>
          )}
        </div>
      </MainLayout>
    </>
  );
};

export default EventDetail;
