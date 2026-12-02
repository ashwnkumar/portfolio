import React, { ReactNode } from "react";

type Props = { title: string; href?: string };

function SectionHeader({ title, href }: Props) {
  return (
    <div className="w-full flex gap-2 items-center justify-start">
      <p className="text-3xl font-serif">{title}</p>
      {/* <div className="h-px bg-white w-full flex-1" /> */}
    </div>
  );
}

export default SectionHeader;
