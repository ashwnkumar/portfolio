"use client";
import { MapPinSimpleIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import Dither from "@/components/Dither";

const nav = [
  { title: "About", href: "/about" },
  { title: "Projects", href: "/projects" },
  { title: "Studio", href: "/studio" },
];

function Footer() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();

      const formattedTime = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);

      setTime(formattedTime);
    };

    updateClock();

    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-around gap-2 w-full">
      <div className="w-full flex items-center justify-between py-2 border-t text-muted-foreground">
        <div className="flex items-center">
          <MapPinSimpleIcon />
          <p className="font-medium">Pune, MH, India</p>
          <p className="ml-2 font-serif inline-flex gap-1 items-center">
            {time}
          </p>
        </div>
        <div className="flex items-center gap-2">
          &copy; All Rights Reserved.
        </div>
      </div>
      {/* <div className="w-full h-36 relative pb-4">
        <Dither
          waveColor="background"
          backgroundColor="foreground"
          ditherMode="bayer"
          colorNum={4}
          pixelSize={2}
          waveSpeed={0.03}
          waveFrequency={3}
          waveAmplitude={0.2}
          mouseEffect="reveal"
          mouseRadius={0.3}
          palette={[]}
          scale={1}
          contrast={1}
          brightness={0}
          mouseStrength={1}
          trail={0.35}
          enableMouseInteraction
          clickRipple={false}
          intro={false}
          disableAnimation={false}
        />
      </div> */}
    </div>
  );
}

export default Footer;
