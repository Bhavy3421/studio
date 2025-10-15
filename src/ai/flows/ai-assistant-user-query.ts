// src/ai/flows/ai-assistant-user-query.ts
'use server';
/**
 * @fileOverview An AI assistant to answer user queries about local services.
 *
 * - aiAssistantUserQuery - A function that handles user queries about local services.
 * - AIAssistantUserQueryInput - The input type for the aiAssistantUserQuery function.
 * - AIAssistantUserQueryOutput - The return type for the aiAssistantUserQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIAssistantUserQueryInputSchema = z.object({
  query: z.string().describe('The user query about local services.'),
});
export type AIAssistantUserQueryInput = z.infer<typeof AIAssistantUserQueryInputSchema>;

const AIAssistantUserQueryOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query.'),
});
export type AIAssistantUserQueryOutput = z.infer<typeof AIAssistantUserQueryOutputSchema>;

export async function aiAssistantUserQuery(input: AIAssistantUserQueryInput): Promise<AIAssistantUserQueryOutput> {
  return aiAssistantUserQueryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiAssistantUserQueryPrompt',
  input: {schema: AIAssistantUserQueryInputSchema},
  output: {schema: AIAssistantUserQueryOutputSchema},
  prompt: `You are a helpful AI assistant that answers questions about local services.

  Answer the following user query: {{{query}}}`,
});

const aiAssistantUserQueryFlow = ai.defineFlow(
  {
    name: 'aiAssistantUserQueryFlow',
    inputSchema: AIAssistantUserQueryInputSchema,
    outputSchema: AIAssistantUserQueryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
