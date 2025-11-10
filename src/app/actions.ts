'use server';

import { generateWebAppPrompt } from '@/ai/flows/generate-web-app-prompt';
import { refineWebAppPrompt, RefineWebAppPromptInput } from '@/ai/flows/refine-web-app-prompt';

export async function handleGeneratePrompt(concept: string): Promise<string> {
  try {
    const result = await generateWebAppPrompt(concept);
    if (!result) {
      throw new Error('AI returned an empty response.');
    }
    return result;
  } catch (error) {
    console.error('Error in handleGeneratePrompt:', error);
    throw new Error('Failed to generate prompt from AI. Please try again.');
  }
}

export async function handleRefinePrompt(input: RefineWebAppPromptInput): Promise<string> {
  try {
    const result = await refineWebAppPrompt(input);
    if (!result) {
      throw new Error('AI returned an empty response during refinement.');
    }
    return result;
  } catch (error) {
    console.error('Error in handleRefinePrompt:', error);
    throw new Error('Failed to refine prompt with AI. Please try again.');
  }
}
