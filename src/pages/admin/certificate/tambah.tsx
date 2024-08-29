'use client'

import { type NextPage } from "next";
import SEOHead from "~/components/header/SEOheader";
import AdminLayout from "~/layouts/admin.layout";
import { api } from "~/utils/api";
import { type FormEventHandler, useState, useMemo } from "react";
import Select, { type MultiValue } from "react-select";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { v4 as uuidv4 } from "uuid"

import { Input } from "~/components/form/form";
import { useRouter } from "next/router";
import Link from "next/link";

const AdminCertificateTambahtPage: NextPage = () => {
  const router = useRouter();
  const createCertificate = api.certificate.create.useMutation();
  const allMember = api.member.getAllIdAndName.useQuery();
  const allEvent = api.event.getAllIdAndName.useQuery();
  const [isValidUntil, setIsValiduntil] = useState(true);
  const [userIds, setUserIds] = useState<
    MultiValue<{
      label: string | null;
      value: string;
    }>
  >([]);

  const [file, setFile] = useState<File | null | undefined>(null);
  const [isLoading, setIsLoading] = useState(false)

  const Bucket = process.env.NEXT_PUBLIC_AWS_BUCKET_NAME;
  const s3 = new S3Client({
    region: process.env.NEXT_PUBLIC_AWS_REGION,
    credentials: {
      accessKeyId: process.env.NEXT_PUBLIC_AWS_ACCESS_KEY_ID as string,
      secretAccessKey: process.env.NEXT_PUBLIC_AWS_SECRET_ACCESS_KEY as string,
    },
  });

  const handleUploadLocalFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (!e.target.files) return;
    setFile(e.target.files[0]);
  };

  const handleUploadS3 = async () => {
    if (!file) return '';
    const ext = file?.name.split(".").at(-1);
    const uid = uuidv4().replace(/-/g, "");
    const fileName = `${uid}${ext ? "." + ext : ""}`;

    try {
      const uploadToS3 = new PutObjectCommand({
        Bucket,
        Key: fileName,
        Body: file,
        ACL: 'public-read',
        ContentDisposition: 'inline',
        ContentType: 'application/pdf',
        
      });
      await s3.send(uploadToS3);

      const fileUrl = `https://${Bucket}.s3.${process.env.NEXT_PUBLIC_AWS_REGION}.amazonaws.com/${fileName}`;
      console.log('File uploaded to:', fileUrl);
      return fileUrl
    } catch (error) {
      console.error(error);
    }
  };

  const membersOptionMemo = useMemo(() => {
    if (allMember.data == null) return [];
    const allMemberDummy = allMember.data.map((m) => ({ label: m.name, value: m.id }));
    return [...allMemberDummy];
  }, [allMember.data]);

  const eventOptionMemo = useMemo(() => {
    if (allEvent.data == null) return [];
    return allEvent.data.map((m) => ({ label: m.name, value: m.id }));
  }, [allEvent.data]);

  const onSubmit: FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    let ids = userIds.map((u) => u.value);
    if(ids.length == 0) {
      ids = ['unknown']
    }

    setIsLoading(true)
    const fileURL = await handleUploadS3()

    const data = {
      name: String(form.get("cert_name")),
      eventId: String(form.get("event_id")),
      userId: ids,
      validUntil: form.get("valid_until") ? String(form.get("valid_until")) : null,
      pdfLink: fileURL
    };

    console.log(data);

    createCertificate
      .mutateAsync(data)
      .then(() => {
        setIsLoading(false)
        alert("berhasil");
        void router.push("/admin/certificate/");
      })
      .catch((e: unknown) => {
        setIsLoading(false)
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
              <Input
                label={"Nama Sertifikat"}
                name={"cert_name"}
                type={"text"}
              />
              <div className="flex gap-3">
                <div className="flex flex-col">
                  <label htmlFor="kadaluarsa">Kadaluarsa</label>
                  <input
                    type="checkbox"
                    name="isValidUntil"
                    id="kadaluarsa"
                    className="my-auto inline-flex"
                    onChange={(e) => {
                      setIsValiduntil(!e.target.checked);
                    }}
                  />
                </div>
                <Input
                  label={"Waktu Kadaluarsa"}
                  name={"valid_until"}
                  type={"date"}
                  className="w-full"
                  disabled={isValidUntil}
                />
              </div>

              <div>
                <label>
                  <span>Pengguna</span>
                  <Select
                    options={membersOptionMemo}
                    onChange={(e) => {
                      setUserIds(e);
                    }}
                    isMulti
                    name="user_ids"
                    closeMenuOnSelect={false}
                  />
                </label>
              </div>

              <div>
                <label>
                  <span>Sertifikat</span>
                  <br />
                  <input
                type="file"
                accept=".pdf"
                onChange={handleUploadLocalFile}
              />
                </label>
            </div>

              <div>
                <label>
                  <span>Acara</span>
                  <Select options={eventOptionMemo} name="event_id" />
                </label>
              </div>

              <button disabled={isLoading} type="submit" className="mx-auto w-fit underline">
                {
                  isLoading ? "Loading..." : "Tambah"
                }
              </button>
            </form>
          </div>

          <div className="flex gap-2">
            <span>Atau</span>
            <Link href="/admin/certificate/claim" className="hover:underline">
              Klaim dengan QR
            </Link>
          </div>
        </div>
      </AdminLayout>
    </>
  );
};

export default AdminCertificateTambahtPage;
