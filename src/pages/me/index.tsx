import { type NextPage } from "next";
import Image from "next/image";
import { type FormEventHandler, type MouseEventHandler, useState } from "react";
import SEOHead from "~/components/header/SEOheader";
import UserLayout from "~/layouts/user.layout";
import { api } from "~/utils/api";

const MeIndexPage: NextPage = () => {
  const profile = api.member.getProfile.useQuery();
  const [nameEditable, setNameEditable] = useState(false);

  const mamberMutation = api.member.changeName.useMutation({
    onSuccess() {
      void profile.refetch();
      setNameEditable((s) => !s);
      alert("berhasil :)");
    },
    onError() {
      alert("gagal :(");
      void profile.refetch();
    },
  });

  const onEditClick: MouseEventHandler<HTMLButtonElement> = (e) => {
    e.preventDefault();
    setNameEditable((s) => !s);
  };

  const onSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    if (profile.data?.data == null) {
      return alert("gagal");
    }
    const form = new FormData(e.currentTarget);

    mamberMutation.mutate({
      newName: String(form.get("new_name")),
      userId: profile.data.data.id,
    });
  };

  return (
    <>
      <UserLayout>
        <SEOHead />

        <div className="flex min-h-[80vh] w-full flex-col items-center justify-center gap-y-2 ">
          <div className="relative h-32 w-32 overflow-hidden rounded-full">
            <Image
              className="object-contain"
              src={
                profile.data?.data.image ??
                "https://dafunda.com/wp-content/uploads/2022/12/Alasan-Kenapa-Bocchi-The-Rock-Jadi-Anime-Komedi-Terbaik.jpg"
              }
              alt="profile"
              fill
            />
          </div>
          {profile.isSuccess && (
            <>
              {nameEditable ? (
                <form onSubmit={onSubmit}>
                  <div className="flex gap-x-4">
                    <input
                      type="text"
                      defaultValue={profile.data?.data.name ?? "-"}
                      name="new_name"
                    />
                    <button>Simpan</button>
                    <button type="button" onClick={onEditClick}>
                      Batal
                    </button>
                  </div>
                </form>
              ) : (
                <span className="text-4xl font-semibold">
                  {profile?.data?.data.name}
                </span>
              )}
            </>
          )}

          <div className="flex gap-3">
            <span>{profile.data?.count_cert} Sertifikat</span>
            <span>|</span>
            <span>{profile.data?.count_event} Acara</span>
          </div>

          {!nameEditable && (
            <button
              className="text-sm underline"
              type="button"
              onClick={onEditClick}
            >
              Ubah
            </button>
          )}
        </div>
      </UserLayout>
    </>
  );
};

export default MeIndexPage;
