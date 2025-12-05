'use server';
/**
 * @fileOverview A flow that improves a poem based on user input.
 *
 * - improvePoem - A function that takes a poem and instructions and returns an improved poem.
 * - ImprovePoemInput - The input type for the improvePoem function.
 * - ImprovePoemOutput - The return type for the improvePoem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImprovePoemInputSchema = z.object({
  poem: z.string().describe('The poem to improve.'),
  instructions: z.string().describe('Instructions on how to improve the poem.'),
});
export type ImprovePoemInput = z.infer<typeof ImprovePoemInputSchema>;

const ImprovePoemOutputSchema = z.object({
  improvedPoem: z.string().describe('The improved poem.'),
});
export type ImprovePoemOutput = z.infer<typeof ImprovePoemOutputSchema>;

export async function improvePoem(input: ImprovePoemInput): Promise<ImprovePoemOutput> {
  return improvePoemFlow(input);
}

const prompt = ai.definePrompt({
  name: 'improvePoemPrompt',
  input: {schema: ImprovePoemInputSchema},
  output: {schema: ImprovePoemOutputSchema},
  prompt: `You are an expert poet. Please improve the following poem based on the user's instructions.  Make sure you keep the same general tone and style as the original poem, unless the instructions say otherwise.\n\nOriginal Poem:\n{{{poem}}}\n\nInstructions:\n{{{instructions}}}`,
});

const improvePoemFlow = ai.defineFlow(
  {
    name: 'improvePoemFlow',
    inputSchema: ImprovePoemInputSchema,
    outputSchema: ImprovePoemOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
