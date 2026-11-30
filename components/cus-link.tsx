import React, { ReactNode } from "react";
import UnderlineToBackground from "./fancy/text/underline-to-background";
import Link from "next/link";

type Props = {
  children: ReactNode;
  className?: string;
  href: string;
  hoverColor?: string;
};

function CusLink({
  children,
  className,
  href,
  hoverColor = "background",
}: Props) {
  return (
    <UnderlineToBackground targetTextColor={hoverColor} className={className}>
      <Link target="_blank" href={href}>{children}</Link>
    </UnderlineToBackground>
  );
}

export default CusLink;
