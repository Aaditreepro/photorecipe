"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/generate", label: "Generate Recipe" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function NavMenu() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-2">
      {navLinks.map((link) => (
        <Button
          key={link.href}
          asChild
          variant={pathname === link.href ? "secondary" : "ghost"}
          className={cn(
            "transition-colors",
            pathname !== link.href && "text-muted-foreground"
          )}
        >
          <Link href={link.href}>{link.label}</Link>
        </Button>
      ))}
    </nav>
  );
}
