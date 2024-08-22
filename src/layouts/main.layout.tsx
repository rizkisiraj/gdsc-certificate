import { twMerge } from "tailwind-merge";
import Footer from "~/components/footer/footer";
import HeaderMain from "~/components/header/main.header";
import quicksand from "~/fonts/quicksand";

interface Props {
  className?: string;
  children: React.ReactNode;
}

const MainLayout: React.FC<Props> = ({ className, children }) => (
  <div className="flex min-h-screen flex-col overflow-y-auto ">
    <HeaderMain />
    <main
      className={twMerge(
        `${quicksand.className} mx-auto h-auto w-full max-w-screen-xl grow bg-red-200 bg-transparent px-2 text-xl font-medium `,
        className
      )}
    >
      {children}
    </main>
    <Footer />
  </div>
);
export default MainLayout;
