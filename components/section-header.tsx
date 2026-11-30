import React, { ReactNode } from "react";

type Props = { title: string; href?: string };

function SectionHeader({ title, href }: Props) {
  return (
    <div className="w-full flex gap-2 items-center justify-center">
      <p className="text-xl text-muted-foreground">{title}</p>
      <div className="h-0.5 bg-border w-full flex-1" />
    </div>
  );
}

export default SectionHeader;
