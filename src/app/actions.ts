'use server';

import {
  recommendCareersBasedOnPersonality,
  RecommendCareersBasedOnPersonalityInput,
  RecommendCareersBasedOnPersonalityOutput,
} from '@/ai/flows/recommend-careers-based-on-personality';
import {
  generatePersonalizedLearningRoadmap,
  GeneratePersonalizedLearningRoadmapInput,
} from '@/ai/flows/generate-personalized-learning-roadmap';

export async function getCareerRecommendations(
  input: RecommendCareersBasedOnPersonalityInput
): Promise<RecommendCareersBasedOnPersonalityOutput> {
  return await recommendCareersBasedOnPersonality(input);
}

export async function getLearningRoadmap(
  input: GeneratePersonalizedLearningRoadmapInput
) {
  return await generatePersonalizedLearningRoadmap(input);
}
