import TextGDSC from "../gdsc/text.gdsc";

const Footer = () => {
  return (
    <footer className="mt-auto  text-white">
      <div className="mx-auto flex max-w-screen-xl flex-col items-center justify-center bg-slate-700 p-8 pb-6">
        <span>
          Copyright <TextGDSC /> {new Date().getFullYear()}
        </span>
        <span className="mt-2 text-xs">
          Dibuat oleh{" "}
          <a
            href="https://github.com/yuandahanif"
            target={"_blank"}
            className="underline"
          >
            yu me
          </a>
        </span>
      </div>
    </footer>
  );
};

export default Footer;
