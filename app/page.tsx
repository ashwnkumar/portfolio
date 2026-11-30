"use client";
import Hero from "@/components/home/hero";
import Work from "@/components/home/work";

function page() {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <Hero />
      <Work />
    </div>
  );
}

export default page;
