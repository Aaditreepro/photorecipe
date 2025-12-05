"use client";

import { AppHeader } from "@/components/app/app-header";
import { AppFooter } from "@/components/app/app-footer";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-grow">
        <div className="py-16 sm:py-24">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h1 className="text-4xl font-headline mb-4">About Recipe Snap</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Recipe Snap is a revolutionary app that transforms your food photos into easy-to-follow recipes.
            </p>
            <div className="text-left space-y-4 font-body">
              <p>
                Have you ever seen a delicious-looking dish online or at a restaurant and wished you knew how to make it? With Recipe Snap, that wish becomes a reality. Our powerful AI analyzes any food image and generates a complete recipe, including ingredients and step-by-step instructions.
              </p>
              <p>
                Our mission is to make cooking more accessible, creative, and fun. Whether you're a seasoned chef looking for new inspiration or a beginner in the kitchen, Recipe Snap is your perfect culinary companion.
              </p>
              <p>
                Simply snap a photo, upload it, and let our AI do the magic. Happy cooking!
              </p>
            </div>
          </div>
        </div>
      </main>
      <AppFooter />
    </div>
  );
}
