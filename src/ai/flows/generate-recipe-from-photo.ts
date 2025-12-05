'use server';

/**
 * @fileOverview Generates a recipe from a photo using a generative AI model.
 *
 * - generateRecipeFromPhoto - A function that handles the recipe generation process.
 * - GenerateRecipeFromPhotoInput - The input type for the generateRecipeFromPhoto function.
 * - GenerateRecipeFromPhotoOutput - The return type for the generateRecipeFromPhoto function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipeFromPhotoInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo to generate a recipe from, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'." 
    ),
});
export type GenerateRecipeFromPhotoInput = z.infer<typeof GenerateRecipeFromPhotoInputSchema>;

const GenerateRecipeFromPhotoOutputSchema = z.object({
  title: z.string().describe('The title of the recipe.'),
  ingredients: z.array(z.string()).describe('A list of ingredients.'),
  instructions: z.array(z.string()).describe('A list of instructions.'),
});
export type GenerateRecipeFromPhotoOutput = z.infer<typeof GenerateRecipeFromPhotoOutputSchema>;

export async function generateRecipeFromPhoto(
  input: GenerateRecipeFromPhotoInput
): Promise<GenerateRecipeFromPhotoOutput> {
  return generateRecipeFromPhotoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecipeFromPhotoPrompt',
  input: {schema: GenerateRecipeFromPhotoInputSchema},
  output: {schema: GenerateRecipeFromPhotoOutputSchema},
  prompt: `You are a creative chef who can come up with a recipe based on a photo. Analyze the image and generate a delicious recipe. The image may contain ingredients or a finished dish. Your task is to create a recipe that a user could follow.

  Analyze the following image and generate a recipe with a title, a list of ingredients, and step-by-step instructions:

  {{media url=photoDataUri}}
  `,
});

const generateRecipeFromPhotoFlow = ai.defineFlow(
  {
    name: 'generateRecipeFromPhotoFlow',
    inputSchema: GenerateRecipeFromPhotoInputSchema,
    outputSchema: GenerateRecipeFromPhotoOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
