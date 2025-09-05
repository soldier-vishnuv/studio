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
  careerPath: z
    .string()
    .describe('The chosen career path for which to generate a learning roadmap.'),
  userSkills: z.array(z.string()).describe('A list of the user’s current skills.'),
  userExperience: z
    .string()
    .describe('A description of the user’s prior experience.'),
  learningStyle: z
    .string()
    .describe('The user’s preferred learning style (e.g., visual, practical, theory-oriented).'),
});

export type GeneratePersonalizedLearningRoadmapInput = z.infer<
  typeof GeneratePersonalizedLearningRoadmapInputSchema
>;

const ResourceSchema = z.object({
  name: z.string().describe('The name of the resource.'),
  type: z.enum(['free', 'paid']).describe('The type of the resource (free or paid).'),
  url: z.string().url().describe('The URL to the resource.'),
});

const RoadmapStepSchema = z.object({
  title: z.string().describe('The title of the learning step or milestone.'),
  resources: z
    .array(ResourceSchema)
    .describe('A list of recommended resources for this step.'),
});

const RoadmapPhaseSchema = z.object({
    title: z.string().describe('The title of the roadmap phase (e.g., "Phase 1: Foundations").'),
    steps: z.array(RoadmapStepSchema).describe('A list of steps within this phase.')
})

const GeneratePersonalizedLearningRoadmapOutputSchema = z.object({
  roadmap: z.array(RoadmapPhaseSchema).describe('A personalized learning roadmap with actionable steps, broken down into phases.'),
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

  Based on the user's chosen career path, current skills, prior experience, and learning style, generate a 3-phase learning roadmap with actionable steps (milestones).
  Each step should include at least one free and one paid resource recommendation (e.g., NPTEL, YouTube, Kaggle for free; Coursera, Udemy, LinkedIn Learning for paid).
  The resource recommendations should be tailored to the user's learning style.

  Career Path: {{{careerPath}}}
  User Skills: {{#if userSkills}}{{#each userSkills}} - {{{this}}}{{/each}}{{else}}None{{/if}}
  User Experience: {{{userExperience}}}
  Learning Style: {{{learningStyle}}}

  Generate a structured roadmap.`,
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
