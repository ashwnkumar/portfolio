import { cn } from "cn";
import { Hashvatar } from "hashvatar/react";

type Props = {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string | null;
  className?: string;
};

function WorkCard({ id, company, role, start, end = null, className }: Props) {
  return (
    <div
      className={cn(
        "group flex items-center justify-start gap-4 hover:shadow-lg rounded-lg transition-shadow duration-300 ease-in-out w-full p-3 border-b",
        className,
      )}
    >
      <Hashvatar
        hash={id}
        mode="dither"
        animated
        size={56}
        className="rounded-sm! group-hover:rounded-md! "
      />
      <div className="flex items-end justify-between w-full">
        <div className="flex flex-col items-start justify-center">
          <h3 className="text-lg font-medium">{company}</h3>
          <h3 className="text-lg  text-muted-foreground">{role}</h3>
        </div>
        <p>
          {start} - {end ?? "Present"}
        </p>
      </div>
    </div>
  );
}

export default WorkCard;
