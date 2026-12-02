"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Highlighter } from "./ui/highlighter";
import { ThemeToggleButton } from "./ui/skiper-ui/skiper26";
import { ThemeToggleButton2 } from "./ui/skiper-ui/skiper4";

const nav = [
  { title: "about", href: "/about" },
  { title: "projects", href: "/projects" },
  { title: "studio", href: "/studio" },
];

function Header() {
  const pathname = usePathname();

  return (
    <div className="backdrop-blur-xs w-full flex items-center justify-between py-4 px-2 sticky top-0">
      <div className="flex items-center gap-2 text-2xl">
        <Link href="/" className="font-serif font-light">
          Ashwin Kumar
        </Link>
      </div>

      <div className="flex items-center gap-6">
        {nav.map((n) => (
          <div
            key={n.href}
            className="text-white/60 hover:text-white transition-colors duration-200 ease-in-out text-lg"
          >
            {pathname === n.href ? (
              <Highlighter
                action="circle"
                color="#fff"
                iterations={1}
                padding={8}
              >
                <Link className="text-white" href={n.href}>
                  {n.title}
                </Link>
              </Highlighter>
            ) : (
              <Link href={n.href}>{n.title}</Link>
            )}
          </div>
        ))}
        {/* <ThemeToggleButton variant="circle" start="top-center" blur /> */}
      </div>
    </div>
  );
}

export default Header;
