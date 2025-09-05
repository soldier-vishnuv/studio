// src/ai/flows/generate-personalized-learning-roadmap.ts
'use server';
/**
 * @fileOverview Generates a personalized learning roadmap for a chosen career path.
 *
 * - generatePersonalizedLearningRoadmap - A function that generates a personalized learning roadmap.
 * - GeneratePersonalizedLearningRoadmapInput - The input type for the generatePersonalizedLearningRoadmap function.
 * - GeneratePersonalizedLearningRoadmapOutput - The return type for the generatePersonalizedLearningRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedLearningRoadmapInputSchema = z.object({
  careerPath: z.string().describe('The chosen career path for which to generate a learning roadmap.'),
  userSkills: z.array(z.string()).describe('A list of the user\u2019s current skills.'),
  userExperience: z.string().describe('A description of the user\u2019s prior experience.'),
});

export type GeneratePersonalizedLearningRoadmapInput = z.infer<
  typeof GeneratePersonalizedLearningRoadmapInputSchema
>;

const GeneratePersonalizedLearningRoadmapOutputSchema = z.object({
  roadmap: z.string().describe('A personalized learning roadmap with actionable steps.'),
});

export type GeneratePersonalizedLearningRoadmapOutput = z.infer<
  typeof GeneratePersonalizedLearningRoadmapOutputSchema
>;

export async function generatePersonalizedLearningRoadmap(
  input: GeneratePersonalizedLearningRoadmapInput
): Promise<GeneratePersonalizedLearningRoadmapOutput> {
  return generatePersonalizedLearningRoadmapFlow(input);
}

const generatePersonalizedLearningRoadmapPrompt = ai.definePrompt({
  name: 'generatePersonalizedLearningRoadmapPrompt',
  input: {schema: GeneratePersonalizedLearningRoadmapInputSchema},
  output: {schema: GeneratePersonalizedLearningRoadmapOutputSchema},
  prompt: `You are an expert career counselor specializing in creating personalized learning roadmaps.

  Based on the user's chosen career path, current skills, and prior experience, generate a 3-phase learning roadmap with actionable steps.
  The roadmap should be tailored to efficiently acquire the necessary skills and knowledge for the chosen career.

  Career Path: {{{careerPath}}}
  User Skills: {{#if userSkills}}{{#each userSkills}} - {{{this}}}{{/each}}{{else}}None{{/if}}
  User Experience: {{{userExperience}}}

  Roadmap:`,
});

const generatePersonalizedLearningRoadmapFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedLearningRoadmapFlow',
    inputSchema: GeneratePersonalizedLearningRoadmapInputSchema,
    outputSchema: GeneratePersonalizedLearningRoadmapOutputSchema,
  },
  async input => {
    const {output} = await generatePersonalizedLearningRoadmapPrompt(input);
    return output!;
  }
);
