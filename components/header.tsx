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
    <div className="bg-background w-full flex items-center justify-between py-4 sticky top-0">
      <div className="flex items-center gap-2 text-xl">
        <Link href="/" className="font-medium font-serif">
          Ashwin Kumar
        </Link>
      </div>

      <div className="flex items-center gap-6">
        {nav.map((n) => (
          <div key={n.href}>
            {pathname === n.href ? (
              <Highlighter
                action="circle"
                color="var(--primary)"
                iterations={1}
                padding={6}
              >
                <Link href={n.href}>{n.title}</Link>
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
