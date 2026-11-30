import UnderlineToBackground from "@/components/fancy/text/underline-to-background";
import { ReactNode } from "react";

const Serif = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <span className={`font-serif italic ${className}`}>{children}</span>;
};

function Hero() {
  return (
    <div className="flex flex-col items-start justify-center py-24 gap-8">
      <h1 className="text-4xl font-serif italic">
        i build things for the web. <br />{" "}
        <span className="text-3xl"> they tend to turn out pretty nice. </span>
      </h1>
      <div className="text-xl space-y-4 text-muted-foreground">
        <p>
          Hey, I&apos;m Ashwin. I&apos;m a <Serif> Full Stack Developer </Serif>{" "}
          based in Pune, India.
        </p>
        <p>
          My happy place is the <Serif> frontend </Serif>, nudging pixels until
          they behave. I visit the backend too, and we get along fine.
        </p>
        <p>
          When I&apos;m not coding, I&apos;m taking photos, overplaying a song
          or saving designs I like.
        </p>
        <p>
          Peek at my{" "}
          <UnderlineToBackground targetTextColor="background">
            {" "}
            resume{" "}
          </UnderlineToBackground>{" "}
          or come say hi on{" "}
          <UnderlineToBackground targetTextColor="background">
            {" "}
            LinkedIn{" "}
          </UnderlineToBackground>
        </p>
      </div>
    </div>
  );
}

export default Hero;
