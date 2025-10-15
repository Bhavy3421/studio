'use server';

import { aiAssistantUserQuery } from '@/ai/flows/ai-assistant-user-query';
import type { AIAssistantUserQueryOutput } from '@/ai/flows/ai-assistant-user-query';

export async function getAIResponse(query: string): Promise<AIAssistantUserQueryOutput> {
  try {
    const response = await aiAssistantUserQuery({ query });
    return response;
  } catch (error) {
    console.error('Error getting AI response:', error);
    return { answer: "Sorry, I'm having trouble connecting. Please try again later." };
  }
}
