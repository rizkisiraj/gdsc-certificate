import Link from "next/link";
import { twMerge } from "tailwind-merge";
import printToLocalDate from "~/libs/dateFormater";

const EventCard: React.FC<{
  id: string;
  name: string;
  description: string;
  time: Date;
  className?: string;
  href: string;
}> = ({ description, name, time, className, href }) => {
  return (
    <div
      className={twMerge(
        `box-border rounded-md border bg-white p-4 w-auto`,
        className ?? ""
      )}
    >
      <Link href={href} className="hover:underline">
        <span className="line-clamp-2">{name}</span>
      </Link>

      <div className="mt-4 flex flex-col">
        <span className="text-sm">{printToLocalDate(time)}</span>
        <p
          className="text-base line-clamp-5"
          dangerouslySetInnerHTML={{ __html: description ?? "" }}
        ></p>
      </div>
    </div>
  );
};

export default EventCard;
