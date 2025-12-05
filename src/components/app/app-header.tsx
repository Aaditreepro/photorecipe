import { ChefHat } from "lucide-react";

export function AppHeader() {
  return (
    <header className="py-4 px-4 sm:px-8 border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary/20 text-primary rounded-lg flex items-center justify-center">
            <ChefHat className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-headline font-medium text-foreground tracking-wide">
            Recipe Snap
          </h1>
        </div>
      </div>
    </header>
  );
}
