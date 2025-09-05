'use server';
/**
 * @fileOverview A career recommendation AI agent based on personality traits.
 *
 * - recommendCareersBasedOnPersonality - A function that handles the career recommendation process.
 * - RecommendCareersBasedOnPersonalityInput - The input type for the recommendCareersBasedOnPersonality function.
 * - RecommendCareersBasedOnPersonalityOutput - The return type for the recommendCareersBasedOnPersonality function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendCareersBasedOnPersonalityInputSchema = z.object({
  personalityTraits: z
    .string()
    .describe(
      'A description of the users personality traits, derived from a psychometric assessment.'
    ),
  userSkills: z.string().describe('A list of the user skills.'),
});
export type RecommendCareersBasedOnPersonalityInput = z.infer<
  typeof RecommendCareersBasedOnPersonalityInputSchema
>;

const RecommendCareersBasedOnPersonalityOutputSchema = z.object({
  careerRecommendations: z
    .string()
    .describe('A list of recommended careers based on personality traits.'),
});
export type RecommendCareersBasedOnPersonalityOutput = z.infer<
  typeof RecommendCareersBasedOnPersonalityOutputSchema
>;

export async function recommendCareersBasedOnPersonality(
  input: RecommendCareersBasedOnPersonalityInput
): Promise<RecommendCareersBasedOnPersonalityOutput> {
  return recommendCareersBasedOnPersonalityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendCareersBasedOnPersonalityPrompt',
  input: {schema: RecommendCareersBasedOnPersonalityInputSchema},
  output: {schema: RecommendCareersBasedOnPersonalityOutputSchema},
  prompt: `You are a career counselor who specializes in recommending careers based on personality traits and skills.

You will use this information to recommend careers that align with the user's personality.

Personality Traits: {{{personalityTraits}}}
User Skills: {{{userSkills}}}

Recommend at least 3 careers.`,
});

const recommendCareersBasedOnPersonalityFlow = ai.defineFlow(
  {
    name: 'recommendCareersBasedOnPersonalityFlow',
    inputSchema: RecommendCareersBasedOnPersonalityInputSchema,
    outputSchema: RecommendCareersBasedOnPersonalityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
