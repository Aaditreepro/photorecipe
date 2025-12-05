"use client";

import { useState } from "react";
import {
  generateRecipeFromPhoto,
  type GenerateRecipeFromPhotoOutput,
} from "@/ai/flows/generate-recipe-from-photo";
import { AppHeader } from "@/components/app/app-header";
import { ImageUploader } from "@/components/app/image-uploader";
import { RecipeView } from "@/components/app/recipe-view";
import { useToast } from "@/hooks/use-toast";
import { AppFooter } from "@/components/app/app-footer";

export default function GeneratePage() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [recipe, setRecipe] = useState<GenerateRecipeFromPhotoOutput | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleImageUpload = async (dataUrl: string) => {
    setIsLoading(true);
    setImageUrl(dataUrl);
    setRecipe(null);

    try {
      const result = await generateRecipeFromPhoto({ photoDataUri: dataUrl });
      setRecipe(result);
    } catch (error) {
      console.error("Error generating recipe:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate a recipe. Please try another image.",
      });
      handleReset();
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setImageUrl(null);
    setRecipe(null);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-8 transition-all duration-500">
        <div className="w-full max-w-6xl mx-auto">
          {(!imageUrl || !recipe) && !isLoading ? (
            <div className="animate-in fade-in duration-1000">
              <ImageUploader
                onImageReady={handleImageUpload}
                isLoading={isLoading}
              />
            </div>
          ) : (
            <div className="animate-in fade-in duration-1000">
              <RecipeView
                imageUrl={imageUrl}
                recipe={recipe}
                isLoadingRecipe={isLoading}
                onReset={handleReset}
              />
            </div>
          )}
        </div>
      </main>
      <AppFooter />
    </div>
  );
}
