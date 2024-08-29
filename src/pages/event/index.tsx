import { type NextPage } from "next";
import SEOHead from "~/components/header/SEOheader";
import { useEffect, useState } from "react";
import MainLayout from "~/layouts/main.layout";
import { api } from "~/utils/api";
import EventCard from "~/components/card/event.card";
import Loading from "~/components/loading/loading";
import ErrorDefault from "~/components/error/error";
import Link from "next/link";
import { useRouter } from "next/router";
import TextGDSC from "~/components/gdsc/text.gdsc";

const AMOUNT_DATA = 12;

const EventIndex: NextPage = () => {
  const router = useRouter();
  const { page: pageQuery } = router.query;
  const [page, setPage] = useState(0);

  const events = api.event.getAll.useQuery(
    { skip: page * AMOUNT_DATA, take: AMOUNT_DATA },
    { keepPreviousData: true }
  );

  useEffect(() => {
    if (pageQuery) {
      setPage(Number(pageQuery));
    } else {
      setPage(0);
    }
  }, [pageQuery]);

  return (
    <>
      <MainLayout>
        <SEOHead />

        <div className="flex min-h-[80vh] w-full flex-col items-center justify-center gap-y-4 py-8">
          <h2 className="mb-5 text-4xl font-semibold">
            Acara Terbaru di <TextGDSC />!
          </h2>

          {events.isLoading && <Loading />}
          {events.isError && <ErrorDefault />}

          {events.isSuccess && (
            <div className="box-border w-full flex flex-wrap gap-3">
              {events.data.data.map((ev) => (
                <EventCard
                  id={ev.id}
                  href={`/event/${ev.id}`}
                  description={ev.description ?? "Tidak ada deskripsi"}
                  name={ev.name}
                  time={ev.time ?? ev.createdAt}
                  key={ev.id}
                  className="w-full md:w-[calc(33%-1em)]"
                />
              ))}
            </div>
          )}

          <div>
            {events.isSuccess && events.data?.data?.length >= AMOUNT_DATA && (
              <Link href={`/event?page=${page + 1}`} shallow>
                Berikutnya
              </Link>
            )}
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default EventIndex;
