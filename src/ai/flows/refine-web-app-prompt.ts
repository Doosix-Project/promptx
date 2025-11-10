'use server';

/**
 * @fileOverview A Genkit flow that refines a web application prompt based on user instructions.
 *
 * - refineWebAppPrompt - A function that refines a web app prompt.
 * - RefineWebAppPromptInput - The input type for the refineWebAppPrompt function.
 * - RefineWebAppPromptOutput - The return type for the refineWebAppPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineWebAppPromptInputSchema = z.object({
  prompt: z.string().describe('The existing web application prompt to be refined.'),
  instruction: z.string().describe('The user\'s instruction for how to refine the prompt.'),
});
export type RefineWebAppPromptInput = z.infer<typeof RefineWebAppPromptInputSchema>;

const RefineWebAppPromptOutputSchema = z.string().describe('The refined, detailed prompt for building the web application.');
export type RefineWebAppPromptOutput = z.infer<typeof RefineWebAppPromptOutputSchema>;

export async function refineWebAppPrompt(input: RefineWebAppPromptInput): Promise<RefineWebAppPromptOutput> {
  return refineWebAppPromptFlow(input);
}

const refineWebAppPromptFlow = ai.defineFlow(
  {
    name: 'refineWebAppPromptFlow',
    inputSchema: RefineWebAppPromptInputSchema,
    outputSchema: RefineWebAppPromptOutputSchema,
  },
  async ({ prompt, instruction }) => {
    const llmResponse = await ai.generate({
      model: 'googleai/gemini-2.5-flash',
      prompt: `You are an expert prompt engineer. Your task is to refine an existing prompt for developing a web application based on a user's instruction.

      Here is the current prompt:
      ---
      ${prompt}
      ---
      
      The user wants to refine it with the following instruction: "${instruction}"
      
      Based on the instruction, rewrite the prompt. The output should be only the new, complete prompt. Do not add any conversational text or explanation.
      
      Refined Prompt:`,
    });

    return llmResponse.text;
  }
);
