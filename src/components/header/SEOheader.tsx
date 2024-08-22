import Head from "next/head";

interface Props {
  title?: string;
  subTitle?: string;
  description?: string;
}

const SEOHead: React.FC<Props> = ({ description, subTitle, title }) => (
  <Head>
    <title>{`${title ?? "GDSC | "}${
      subTitle ?? "Universitas Islam Indonesia"
    }`}</title>
    <meta
      name="description"
      content={
        description ??
        "Web resmi dari Google Developer Student Clubs Universitas Islam Indonesia"
      }
    />
    <link rel="icon" href="/favicon.ico" />
    <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />
    <link rel="icon" href="/favicon.ico" type="image/x-icon"></link>
  </Head>
);
export default SEOHead;
