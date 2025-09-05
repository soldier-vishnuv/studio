'use server';

import {
  recommendCareersBasedOnPersonality,
  RecommendCareersBasedOnPersonalityInput,
} from '@/ai/flows/recommend-careers-based-on-personality';
import {
  generatePersonalizedLearningRoadmap,
  GeneratePersonalizedLearningRoadmapInput,
} from '@/ai/flows/generate-personalized-learning-roadmap';

export async function getCareerRecommendations(
  input: RecommendCareersBasedOnPersonalityInput
) {
  return await recommendCareersBasedOnPersonality(input);
}

export async function getLearningRoadmap(
  input: GeneratePersonalizedLearningRoadmapInput
) {
  return await generatePersonalizedLearningRoadmap(input);
}
