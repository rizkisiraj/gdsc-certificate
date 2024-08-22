import { twMerge } from "tailwind-merge";
import Footer from "~/components/footer/footer";
import quicksand from "~/fonts/quicksand";

interface Props {
  className?: string;
  children: React.ReactNode;
}

const LandingLayout: React.FC<Props> = ({ className, children }) => (
  <div className="min-h-screen ">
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
export default LandingLayout;
