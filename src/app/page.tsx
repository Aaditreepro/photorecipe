import Image from "next/image";
import Link from "next/link";
import { AppHeader } from "@/components/app/app-header";
import { Button } from "@/components/ui/button";
import { AppFooter } from "@/components/app/app-footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[60vh] flex items-center justify-center text-center text-white">
          <Image
            src="https://picsum.photos/seed/1/1200/800"
            alt="Delicious food"
            fill
            className="object-cover"
            data-ai-hint="food table"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 p-4 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <h2 className="text-4xl md:text-6xl font-headline mb-4">
              Snap a photo, get a recipe.
            </h2>
            <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Turn any food photo into a delicious recipe with the power of AI.
            </p>
            <Button asChild size="lg">
              <Link href="/generate">Start Cooking</Link>
            </Button>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 sm:py-24 bg-secondary">
          <div className="max-w-6xl mx-auto px-4">
            <h3 className="text-3xl font-headline text-center mb-12">
              What our users are saying
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-card p-6 rounded-lg shadow-md">
                <p className="font-body italic mb-4">
                  "I had a picture of a dish from a restaurant, and Recipe Snap gave me a recipe that tasted just like it! Amazing!"
                </p>
                <p className="font-semibold text-right">- Foodie_123</p>
              </div>
              <div className="bg-card p-6 rounded-lg shadow-md">
                <p className="font-body italic mb-4">
                  "This app is a game-changer for using up leftover ingredients. I just snap a pic and get instant inspiration."
                </p>
                <p className="font-semibold text-right">- CreativeCook</p>
              </div>
              <div className="bg-card p-6 rounded-lg shadow-md">
                <p className="font-body italic mb-4">
                  "So easy to use and the recipes are surprisingly accurate and delicious. Highly recommended!"
                </p>
                <p className="font-semibold text-right">- WeeknightChef</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <AppFooter />
    </div>
  );
}
