import Link from "next/link";
import { ChefHat } from "lucide-react";

export function AppFooter() {
  return (
    <footer className="bg-card border-t">
      <div className="max-w-6xl mx-auto py-8 px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary/20 text-primary rounded-lg flex items-center justify-center">
              <ChefHat className="h-5 w-5" />
            </div>
            <h1 className="text-xl font-headline font-medium text-foreground tracking-wide">
              Recipe Snap
            </h1>
          </div>
          <nav className="flex gap-4 sm:gap-6 font-body text-muted-foreground">
            <Link href="/about" className="hover:text-primary transition-colors">About</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
          </nav>
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Recipe Snap. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
