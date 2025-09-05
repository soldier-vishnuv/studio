export type AssessmentSubmitData = {
  personalityTraits: string;
  userSkills: string[];
  lifeSkills: string[];
  interests: string[];
  userExperience: string;
};

export type CareerRecs = {
  careerRecommendations: {
    career: string;
    description: string;
  }[];
  skillGraph: {
    name: string;
    level: number;
  }[];
  personalityMap: string;
  interestCloud: string[];
};

export type Roadmap = {
  roadmap: string;
};
