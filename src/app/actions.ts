'use server';

import {
  recommendCareersBasedOnPersonality,
  RecommendCareersBasedOnPersonalityInput,
  RecommendCareersBasedOnPersonalityOutput,
} from '@/ai/flows/recommend-careers-based-on-personality';
import {
  generatePersonalizedLearningRoadmap,
  GeneratePersonalizedLearningRoadmapInput,
  GeneratePersonalizedLearningRoadmapOutput,
} from '@/ai/flows/generate-personalized-learning-roadmap';

export async function getCareerRecommendations(
  input: RecommendCareersBasedOnPersonalityInput
): Promise<RecommendCareersBasedOnPersonalityOutput> {
  return await recommendCareersBasedOnPersonality(input);
}

export async function getLearningRoadmap(
  input: GeneratePersonalizedLearningRoadmapInput
): Promise<GeneratePersonalizedLearningRoadmapOutput> {
  return await generatePersonalizedLearningRoadmap(input);
}
