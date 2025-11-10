'use server';

/**
 * @fileOverview A Genkit flow that transforms a basic web application concept into a detailed prompt.
 *
 * - generateWebAppPrompt - A function that generates a detailed web app prompt from a basic concept.
 * - GenerateWebAppPromptInput - The input type for the generateWebAppPrompt function.
 * - GenerateWebAppPromptOutput - The return type for the generateWebAppPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWebAppPromptInputSchema = z.object({
  concept: z.string().describe('The basic concept for a web application.'),
});
export type GenerateWebAppPromptInput = z.infer<typeof GenerateWebAppPromptInputSchema>;

const GenerateWebAppPromptOutputSchema = z.string().describe('A detailed prompt for building the web application.');
export type GenerateWebAppPromptOutput = z.infer<typeof GenerateWebAppPromptOutputSchema>;

export async function generateWebAppPrompt(concept: string): Promise<GenerateWebAppPromptOutput> {
  return generateWebAppPromptFlow({ concept });
}

const prompt = ai.definePrompt({
  name: 'generateWebAppPromptPrompt',
  input: {schema: GenerateWebAppPromptInputSchema},
  output: {schema: GenerateWebAppPromptOutputSchema},
  prompt: `You are an expert prompt engineer specializing in creating detailed prompts for web application development.

  Based on the following basic concept, generate a comprehensive and detailed prompt that can be used to build the web application. The prompt should include details about functionality, user interface, data storage, and any other relevant aspects.

  Basic Concept: {{{concept}}}

  Detailed Prompt:`,
});

const generateWebAppPromptFlow = ai.defineFlow(
  {
    name: 'generateWebAppPromptFlow',
    inputSchema: GenerateWebAppPromptInputSchema,
    outputSchema: GenerateWebAppPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
