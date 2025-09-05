'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  BarChart,
  Book,
  Brain,
  CheckCircle,
  ChevronRight,
  Cloud,
  Loader2,
  Map,
  Rocket,
  Sparkles,
  Target,
} from 'lucide-react';
import type { CareerRecs, Roadmap, AssessmentSubmitData } from '@/lib/types';
import { getLearningRoadmap } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import {
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  BarChart as RechartsBarChart,
} from 'recharts';
import { ChartTooltipContent, ChartContainer } from './ui/chart';

type DashboardProps = {
  careerRecs: CareerRecs;
  assessmentData: AssessmentSubmitData;
};

type RoadmapStep = {
  text: string;
  completed: boolean;
};

type RoadmapPhase = {
  title: string;
  steps: RoadmapStep[];
};

function parseRoadmap(roadmapText: string): RoadmapPhase[] {
  const phases: RoadmapPhase[] = [];
  const phaseRegex = /Phase \d+:\s*(.*)/g;
  const stepRegex = /-\s*(.*)/g;

  const parts = roadmapText.split(phaseRegex).filter(p => p.trim() !== '');

  for (let i = 0; i < parts.length; i += 2) {
    const title = parts[i].trim();
    const stepsContent = parts[i + 1] || '';
    const steps: RoadmapStep[] = [];
    let match;
    while ((match = stepRegex.exec(stepsContent)) !== null) {
      steps.push({ text: match[1].trim(), completed: false });
    }
    phases.push({ title, steps });
  }

  return phases.length > 0
    ? phases
    : [{ title: 'Generated Roadmap', steps: [{ text: roadmapText, completed: false }] }];
}

export default function Dashboard({
  careerRecs,
  assessmentData,
}: DashboardProps) {
  const [selectedCareer, setSelectedCareer] = useState<string | null>(null);
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [parsedRoadmap, setParsedRoadmap] = useState<RoadmapPhase[]>([]);
  const [isLoadingRoadmap, setIsLoadingRoadmap] = useState(false);
  const { toast } = useToast();

  const recommendations = useMemo(
    () => careerRecs.careerRecommendations,
    [careerRecs]
  );

  useEffect(() => {
    if (recommendations.length > 0 && !selectedCareer) {
      setSelectedCareer(recommendations[0].career);
    }
  }, [recommendations, selectedCareer]);

  const handleGenerateRoadmap = async (career: string) => {
    setSelectedCareer(career);
    setIsLoadingRoadmap(true);
    setRoadmap(null);
    setParsedRoadmap([]);
    try {
      const result = await getLearningRoadmap({
        careerPath: career,
        userSkills: assessmentData.userSkills,
        userExperience: assessmentData.userExperience,
      });
      setRoadmap(result);
      setParsedRoadmap(parseRoadmap(result.roadmap));
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error generating roadmap',
        description:
          'There was a problem generating the learning roadmap. Please try again.',
      });
    } finally {
      setIsLoadingRoadmap(false);
    }
  };

  const handleStepToggle = (phaseIndex: number, stepIndex: number) => {
    const newParsedRoadmap = [...parsedRoadmap];
    newParsedRoadmap[phaseIndex].steps[stepIndex].completed =
      !newParsedRoadmap[phaseIndex].steps[stepIndex].completed;
    setParsedRoadmap(newParsedRoadmap);
  };

  const totalSteps = useMemo(
    () => parsedRoadmap.reduce((sum, phase) => sum + phase.steps.length, 0),
    [parsedRoadmap]
  );
  const completedSteps = useMemo(
    () =>
      parsedRoadmap.reduce(
        (sum, phase) =>
          sum + phase.steps.filter(step => step.completed).length,
        0
      ),
    [parsedRoadmap]
  );

  const progressPercentage =
    totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;

  const skillsData = useMemo(
    () => careerRecs.skillGraph,
    [careerRecs.skillGraph]
  );

  const chartConfig = useMemo(() => {
    const config: any = {};
    skillsData.forEach(skill => {
      config[skill.name] = {
        label: skill.name,
      };
    });
    return config;
  }, [skillsData]);


  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-1 space-y-8">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <Target className="text-primary" /> Career Matches
            </CardTitle>
            <CardDescription>
              Based on your assessment, here are your top career matches.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recommendations.map(({ career, description }) => (
              <Accordion type="single" collapsible key={career}>
              <AccordionItem value={career} className="border-b-0">
                  <Card className="mb-2">
                    <AccordionTrigger
                      className="p-4 text-lg font-semibold hover:no-underline"
                      onClick={() => handleGenerateRoadmap(career)}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-full ${
                            selectedCareer === career
                              ? 'bg-primary/10'
                              : 'bg-muted'
                          }`}
                        >
                          <Rocket
                            className={`w-5 h-5 ${
                              selectedCareer === career
                                ? 'text-primary'
                                : 'text-muted-foreground'
                            }`}
                          />
                        </div>
                        {career}
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-4 pt-0">
                      <p>{description}</p>
                    </AccordionContent>
                  </Card>
                </AccordionItem>
              </Accordion>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <BarChart className="text-primary" /> Skill Graph
            </CardTitle>
            <CardDescription>
              Your estimated proficiency in key areas.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
              <RechartsBarChart
                accessibilityLayer
                data={skillsData}
                layout="vertical"
                margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
              >
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
                  width={100}
                />
                <Tooltip
                  cursor={{ fill: 'hsl(var(--muted))' }}
                  content={<ChartTooltipContent />}
                />
                <Bar dataKey="level" radius={[0, 4, 4, 0]} fill="hsl(var(--primary))" />
              </RechartsBarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <Brain className="text-primary" /> Personality Map
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{careerRecs.personalityMap}</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <Cloud className="text-primary" /> Interest Cloud
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {careerRecs.interestCloud.map(interest => (
              <Badge key={interest} variant="secondary">{interest}</Badge>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card className="shadow-xl shadow-primary/10">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <Map className="text-primary" /> Your Learning Roadmap
            </CardTitle>
            <CardDescription>
              Your personalized, AI-generated plan to achieve your career goals.
              {selectedCareer && ` For: ${selectedCareer}`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoadingRoadmap ? (
              <div className="flex flex-col items-center justify-center h-96 gap-4 text-muted-foreground">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
                <p className="font-semibold">Generating your roadmap...</p>
                <p className="text-sm">
                  Our AI is crafting the perfect plan for you.
                </p>
              </div>
            ) : parsedRoadmap.length > 0 ? (
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-medium">Overall Progress</p>
                    <p className="text-sm font-bold text-primary">
                      {Math.round(progressPercentage)}%
                    </p>
                  </div>
                  <Progress value={progressPercentage} className="h-3" />
                </div>
                <Accordion
                  type="single"
                  collapsible
                  className="w-full"
                  defaultValue="Phase 1"
                >
                  {parsedRoadmap.map((phase, phaseIndex) => (
                    <AccordionItem
                      key={phase.title}
                      value={phase.title}
                      className="border-b-0"
                    >
                      <Card className="mb-2">
                        <AccordionTrigger className="p-4 text-lg font-semibold hover:no-underline">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-full">
                              <Rocket className="w-5 h-5 text-primary" />
                            </div>
                            {phase.title}
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="p-4 pt-0">
                          <div className="space-y-3">
                            {phase.steps.map((step, stepIndex) => (
                              <div
                                key={step.text}
                                className={`flex items-start gap-3 p-3 rounded-md transition-colors ${
                                  step.completed
                                    ? 'bg-primary/5 text-muted-foreground line-through'
                                    : 'bg-muted/50'
                                }`}
                              >
                                <button
                                  onClick={() =>
                                    handleStepToggle(phaseIndex, stepIndex)
                                  }
                                >
                                  <CheckCircle
                                    className={`w-5 h-5 mt-0.5 shrink-0 transition-colors ${
                                      step.completed
                                        ? 'text-primary'
                                        : 'text-muted-foreground/50'
                                    }`}
                                  />
                                </button>
                                <p className="flex-1">{step.text}</p>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </Card>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-96 gap-4 text-center text-muted-foreground border-2 border-dashed rounded-lg">
                <Book className="w-12 h-12" />
                <p className="font-semibold">
                  Select a career to generate your roadmap
                </p>
                <p className="text-sm max-w-xs">
                  Choose one of your career matches to see a step-by-step
                  learning plan.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

Dashboard.Skeleton = function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start animate-pulse">
      <div className="lg:col-span-1 space-y-8">
        <div className="h-48 bg-muted rounded-lg"></div>
        <div className="h-64 bg-muted rounded-lg"></div>
        <div className="h-32 bg-muted rounded-lg"></div>
        <div className="h-32 bg-muted rounded-lg"></div>
      </div>
      <div className="lg:col-span-2 h-[40rem] bg-muted rounded-lg"></div>
    </div>
  );
};
