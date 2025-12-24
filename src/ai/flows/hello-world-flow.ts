'use server';
/**
 * @fileOverview A simple "Hello World" flow.
 *
 * - helloWorld - A function that returns a greeting.
 * - HelloWorldInput - The input type for the helloWorld function.
 * - HelloWorldOutput - The return type for the helloWorld function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const HelloWorldInputSchema = z.object({
  name: z.string().describe('The name to include in the greeting.'),
});
export type HelloWorldInput = z.infer<typeof HelloWorldInputSchema>;

const HelloWorldOutputSchema = z.object({
  greeting: z.string().describe('The generated greeting.'),
});
export type HelloWorldOutput = z.infer<typeof HelloWorldOutputSchema>;

export async function hello_world(
  input: HelloWorldInput
): Promise<HelloWorldOutput> {
  return helloWorldFlow(input);
}

const prompt = ai.definePrompt({
  name: 'helloWorldPrompt',
  input: { schema: HelloWorldInputSchema },
  output: { schema: HelloWorldOutputSchema },
  prompt: `You are a friendly greeter. Generate a short, friendly greeting for {{{name}}}.`,
});

const helloWorldFlow = ai.defineFlow(
  {
    name: 'helloWorldFlow',
    inputSchema: HelloWorldInputSchema,
    outputSchema: HelloWorldOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
