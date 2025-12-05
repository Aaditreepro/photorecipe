"use client";

import { useState } from "react";
import { generatePoemFromPhoto } from "@/ai/flows/generate-poem-from-photo";
import { AppHeader } from "@/components/app/app-header";
import { ImageUploader } from "@/components/app/image-uploader";
import { PoemView } from "@/components/app/poem-view";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [poem, setPoem] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleImageUpload = async (dataUrl: string) => {
    setIsLoading(true);
    setImageUrl(dataUrl);
    setPoem(null);

    try {
      const result = await generatePoemFromPhoto({ photoDataUri: dataUrl });
      setPoem(result.poem);
    } catch (error) {
      console.error("Error generating poem:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate a poem. Please try another image.",
      });
      handleReset();
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setImageUrl(null);
    setPoem(null);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-8 transition-all duration-500">
        <div className="w-full max-w-6xl mx-auto">
          {(!imageUrl || !poem) && !isLoading ? (
            <div className="animate-in fade-in duration-1000">
              <ImageUploader
                onImageReady={handleImageUpload}
                isLoading={isLoading}
              />
            </div>
          ) : (
            <div className="animate-in fade-in duration-1000">
              <PoemView
                imageUrl={imageUrl}
                poem={poem}
                setPoem={setPoem}
                isLoadingPoem={isLoading}
                onReset={handleReset}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
