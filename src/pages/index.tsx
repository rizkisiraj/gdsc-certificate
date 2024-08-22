import { type NextPage } from "next";
import SEOHead from "~/components/header/SEOheader";
import LandingLayout from "~/layouts/landing.layout";
import styled from "styled-components";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { signIn, useSession } from "next-auth/react";
import HeaderMain from "~/components/header/main.header";
import TextGDSC from "~/components/gdsc/text.gdsc";
import { api } from "~/utils/api";
import Loading from "~/components/loading/loading";
import EventCard from "~/components/card/event.card";
import ErrorDefault from "~/components/error/error";

const Hero = styled.section`
  scroll-snap-type: y mandatory;

  & #gdsc-title {
    /* background-color: salmon; */
    & span {
      transition-duration: 300ms;
    }

    &:hover {
      cursor: default;

      & span:nth-child(1) {
        transform: rotate(0deg);
      }
      & span:nth-child(2) {
        transform: rotate(0deg);
      }
      & span:nth-child(3) {
        transform: rotate(0deg);
      }
      & span:nth-child(4) {
        transform: rotate(0deg);
      }
    }

    & span:nth-child(1) {
      transform: rotate(10deg);
    }
    & span:nth-child(2) {
      transform: rotate(-10deg);
    }
    & span:nth-child(3) {
      transform: rotate(10deg);
    }
    & span:nth-child(4) {
      transform: rotate(5deg);
    }
  }
`;

const EventIndexPage: NextPage = () => {
  const events = api.event.getAll.useQuery({ take: 6 });
  const { data, status } = useSession();
  const greatingRef = useRef<HTMLDivElement | null>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    const ref = greatingRef.current;
    if (ref?.textContent && !firstRender.current) {
      `We're finally here! Checkout what's currently happening on GDSC UII.`
        .split(" ")
        .map((w, i) => {
          setTimeout(() => {
            ref.textContent = `${ref?.textContent ?? ""} ${w}`;
          }, 300 * i);
        });
    }

    return () => {
      firstRender.current = false;
    };
  }, []);

  return (
    <>
      <LandingLayout className="">
        <SEOHead />

        <Hero className="flex min-h-screen w-full flex-col items-center justify-center gap-y-4">
          <h1 className="text-center text-7xl font-semibold">
            Welcome to <TextGDSC id="gdsc-title" />
            UII!
          </h1>

          <div className="text-center text-base" ref={greatingRef}>
            {" "}
          </div>

          <div className="mt-16 flex gap-3">
            {status == "unauthenticated" && (
              <button
                type="button"
                className="rounded-full bg-gdsc-blue p-2 px-9 text-white duration-150 hover:bg-opacity-80"
                onClick={() => void signIn("discord", { callbackUrl: "/me" })}
              >
                Masuk
              </button>
            )}

            {status == "authenticated" && (
              <>
                <Link
                  href={"/me"}
                  className="inline-flex items-center gap-x-3 rounded-full bg-gdsc-blue p-2 px-2 pr-5 text-white duration-150 hover:bg-opacity-80"
                >
                  <div className="relative inline-flex h-10 w-10 overflow-hidden rounded-full">
                    <Image
                      className="object-contain"
                      src={
                        data.user.image ??
                        "https://dafunda.com/wp-content/uploads/2022/12/Alasan-Kenapa-Bocchi-The-Rock-Jadi-Anime-Komedi-Terbaik.jpg"
                      }
                      alt="profile"
                      fill
                    />
                  </div>
                  <span>Dashboard</span>
                </Link>

                {data?.user.role == "admin" && (
                  <Link
                    href={"/admin"}
                    className="inline-flex items-center justify-center gap-x-3 rounded-full bg-gdsc-blue p-2 px-5 text-center text-white duration-150 hover:bg-opacity-80"
                  >
                    <span>Admin</span>
                  </Link>
                )}
              </>
            )}
          </div>
        </Hero>

        <HeaderMain />

        <div className="flex flex-col py-10 md:flex-row">
          <div className="h-960 relative w-full">
            <Image
              src={"/images/gdsc-uii-signature-logo.webp"}
              alt=""
              className="object-contain"
              fill
            />
          </div>

          <div className="space-y-5">
            <h2 className="text-4xl font-semibold">
              Apa itu <TextGDSC /> UII?
            </h2>
            <p>
              Google Developer Student Clubs (GDSC) adalah sebuah komunitas
              developer mahasiswa yang tertarik untuk mempelajari teknologi
              serta mengimplementasikannya pada proyek nyata, dengan disupervisi
              secara langsung oleh Google melalui Community Manager-nya.
            </p>

            <span className="mt-8 inline-flex text-base">
              Kini GDSC telah hadir di UII.{" "}
              <Link
                className="text-gdsc-blue"
                href={"https://gdsc.community.dev/universitas-islam-indonesia"}
                target="_blank"
              >
                Lebih lanjut
              </Link>
            </span>
          </div>
        </div>

        <div className="mt-16 h-auto pb-5">
          <h2 className="mb-5 text-4xl font-semibold">
            Acara Terbaru di <TextGDSC />!
          </h2>

          {events.isLoading && <Loading />}
          {events.isError && <ErrorDefault />}

          {events.isSuccess && (
            <div className="box-border flex flex-wrap gap-3">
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
        </div>
      </LandingLayout>
    </>
  );
};

export default EventIndexPage;
