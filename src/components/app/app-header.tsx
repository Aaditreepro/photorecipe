import { ChefHat } from "lucide-react";
import Link from "next/link";
import { NavMenu } from "./nav-menu";

export function AppHeader() {
  return (
    <header className="py-4 px-4 sm:px-8 border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-20">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary/20 text-primary rounded-lg flex items-center justify-center">
            <ChefHat className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-headline font-medium text-foreground tracking-wide">
            Recipe Snap
          </h1>
        </Link>
        <NavMenu />
      </div>
    </header>
  );
}