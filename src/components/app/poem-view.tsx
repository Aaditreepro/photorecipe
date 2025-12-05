"use client";

import { useState } from "react";
import Image from "next/image";
import {
  LoaderCircle,
  Share2,
  Sparkles,
  Undo2,
  ClipboardCopy,
} from "lucide-react";
import { improvePoem } from "@/ai/flows/improve-poem";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface PoemViewProps {
  imageUrl: string | null;
  poem: string | null;
  setPoem: (poem: string) => void;
  isLoadingPoem: boolean;
  onReset: () => void;
}

export function PoemView({
  imageUrl,
  poem,
  setPoem,
  isLoadingPoem,
  onReset,
}: PoemViewProps) {
  const [instructions, setInstructions] = useState("");
  const [isImproving, setIsImproving] = useState(false);
  const { toast } = useToast();

  const handleImprovePoem = async () => {
    if (!poem || !instructions) return;
    setIsImproving(true);
    try {
      const result = await improvePoem({ poem, instructions });
      setPoem(result.improvedPoem);
      setInstructions("");
      toast({
        title: "Poem Improved!",
        description: "The AI has refined your poem.",
      });
    } catch (error) {
      console.error("Error improving poem:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to improve the poem.",
      });
    } finally {
      setIsImproving(false);
    }
  };

  const handleShare = () => {
    if (!poem) return;
    navigator.clipboard.writeText(poem);
    toast({
      description: "Poem copied to clipboard!",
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
              alt="Uploaded context for poem"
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
              Your Poem
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoadingPoem ? (
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/6" />
                <Skeleton className="h-4 w-full" />
              </div>
            ) : (
              <Textarea
                value={poem || ""}
                onChange={(e) => setPoem(e.target.value)}
                placeholder="Your poem will appear here..."
                className="font-body text-base leading-relaxed h-64 resize-none"
              />
            )}
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardContent className="p-4 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Input
                placeholder="How should the AI improve your poem? (e.g., make it shorter)"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                disabled={isImproving || isLoadingPoem}
              />
              <Button
                onClick={handleImprovePoem}
                disabled={isImproving || isLoadingPoem || !instructions}
              >
                {isImproving ? (
                  <LoaderCircle className="animate-spin" />
                ) : (
                  <Sparkles />
                )}
                <span className="hidden sm:inline ml-2">Improve</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-end gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" onClick={handleShare}>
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
