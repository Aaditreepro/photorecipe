"use client";

import Image from "next/image";
import { Share2, Undo2, ClipboardCopy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { GenerateRecipeFromPhotoOutput } from "@/ai/flows/generate-recipe-from-photo";

interface RecipeViewProps {
  imageUrl: string | null;
  recipe: GenerateRecipeFromPhotoOutput | null;
  isLoadingRecipe: boolean;
  onReset: () => void;
}

export function RecipeView({
  imageUrl,
  recipe,
  isLoadingRecipe,
  onReset,
}: RecipeViewProps) {
  const { toast } = useToast();

  const handleShare = () => {
    if (!recipe) return;
    const recipeText = `
Recipe: ${recipe.title}

Ingredients:
${recipe.ingredients.join("\n")}

Instructions:
${recipe.instructions.map((step, i) => `${i + 1}. ${step}`).join("\n")}
    `;
    navigator.clipboard.writeText(recipeText.trim());
    toast({
      description: "Recipe copied to clipboard!",
      action: <ClipboardCopy className="h-4 w-4 text-foreground" />,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
      <Card className="overflow-hidden shadow-lg">
        <CardContent className="p-0 aspect-[4/3] relative">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt="Uploaded context for recipe"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          ) : (
            <Skeleton className="w-full h-full" />
          )}
        </CardContent>
      </Card>
      <div className="flex flex-col gap-4">
        <Card className="flex-grow shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl tracking-wide">
              {isLoadingRecipe ? (
                <Skeleton className="h-8 w-3/4" />
              ) : (
                recipe?.title || "Your Recipe"
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {isLoadingRecipe ? (
              <div className="space-y-4">
                <div>
                  <Skeleton className="h-6 w-1/3 mb-2" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                </div>
                <div>
                  <Skeleton className="h-6 w-1/3 mb-2" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                </div>
              </div>
            ) : (
              recipe && (
                <>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 font-headline tracking-wide">
                      Ingredients
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-base">
                      {recipe.ingredients.map((ingredient, i) => (
                        <li key={i}>{ingredient}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 font-headline tracking-wide">
                      Instructions
                    </h3>
                    <ol className="list-decimal list-inside space-y-2 text-base leading-relaxed">
                      {recipe.instructions.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </>
              )
            )}
          </CardContent>
        </Card>

        <div className="flex items-center justify-end gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  onClick={handleShare}
                  disabled={isLoadingRecipe || !recipe}
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Copy to Clipboard</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="destructive" onClick={onReset}>
                  <Undo2 className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Start Over</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
    </div>
  );
}
