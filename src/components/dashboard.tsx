'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import Link from 'next/link';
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
  Cloud,
  DollarSign,
  ExternalLink,
  Loader2,
  Map,
  Rocket,
  Target,
  Clock,
} from 'lucide-react';
import type {
  CareerRecs,
  Roadmap,
  AssessmentSubmitData,
  RoadmapPhase,
  RoadmapStep,
} from '@/lib/types';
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
import { cn } from '@/lib/utils';
import { CircularProgress } from './circular-progress';

type DashboardProps = {
  careerRecs: CareerRecs;
  assessmentData: AssessmentSubmitData;
};

type ClientRoadmapStep = RoadmapStep & {
  completed: boolean;
};

type ClientRoadmapPhase = {
  title: string;
  steps: ClientRoadmapStep[];
};

type TimelineOption = '3 months' | '6 months' | '1 year';
const timelineOptions: TimelineOption[] = ['3 months', '6 months', '1 year'];

function processRoadmap(roadmap: Roadmap): ClientRoadmapPhase[] {
  return roadmap.roadmap.map(phase => ({
    ...phase,
    steps: phase.steps.map(step => ({
      ...step,
      completed: false,
    })),
  }));
}

export default function Dashboard({
  careerRecs,
  assessmentData,
}: DashboardProps) {
  const [selectedCareer, setSelectedCareer] = useState<string | null>(null);
  const [roadmapData, setRoadmapData] = useState<Roadmap | null>(null);
  const [clientRoadmap, setClientRoadmap] = useState<ClientRoadmapPhase[]>([]);
  const [isLoadingRoadmap, setIsLoadingRoadmap] = useState(false);
  const [selectedTimeline, setSelectedTimeline] =
    useState<TimelineOption>('3 months');
  const { toast } = useToast();

  const recommendations = useMemo(
    () => careerRecs.careerRecommendations,
    [careerRecs]
  );

  const handleGenerateRoadmap = useCallback(async (
    career: string,
    timeline: TimelineOption,
    isUserClick: boolean = true
  ) => {
    if (isUserClick) {
      setSelectedCareer(career);
      setSelectedTimeline(timeline);
    }
    setIsLoadingRoadmap(true);
    setRoadmapData(null);
    setClientRoadmap([]);
    try {
      const result = await getLearningRoadmap({
        careerPath: career,
        userSkills: assessmentData.userSkills,
        userExperience: assessmentData.userExperience,
        learningStyle: assessmentData.learningStyle,
        timeline: timeline,
      });
      setRoadmapData(result);
      setClientRoadmap(processRoadmap(result));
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
  }, [assessmentData, toast]);


  useEffect(() => {
    if (recommendations.length > 0 && !selectedCareer) {
      const firstCareer = recommendations[0].career;
      setSelectedCareer(firstCareer);
      handleGenerateRoadmap(firstCareer, selectedTimeline, false);
    }
  }, [recommendations, selectedCareer, handleGenerateRoadmap, selectedTimeline]);


  const handleStepToggle = (phaseIndex: number, stepIndex: number) => {
    const newClientRoadmap = [...clientRoadmap];
    newClientRoadmap[phaseIndex].steps[stepIndex].completed =
      !newClientRoadmap[phaseIndex].steps[stepIndex].completed;
    setClientRoadmap(newClientRoadmap);
  };

  const totalSteps = useMemo(
    () => clientRoadmap.reduce((sum, phase) => sum + phase.steps.length, 0),
    [clientRoadmap]
  );
  const completedSteps = useMemo(
    () =>
      clientRoadmap.reduce(
        (sum, phase) =>
          sum + phase.steps.filter(step => step.completed).length,
        0
      ),
    [clientRoadmap]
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
            {recommendations.map(({ career, description, successPotential }) => (
              <Accordion type="single" collapsible key={career}>
                <AccordionItem value={career} className="border-b-0">
                  <Card
                    className={`mb-2 transition-all ${
                      selectedCareer === career
                        ? 'border-primary shadow-primary/20'
                        : ''
                    }`}
                  >
                    <AccordionTrigger
                      className="p-4 text-lg font-semibold hover:no-underline"
                      onClick={() => {
                        if (selectedCareer !== career) {
                           handleGenerateRoadmap(career, selectedTimeline)
                        }
                      }}
                    >
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2 rounded-full transition-colors ${
                              selectedCareer === career
                                ? 'bg-primary/10'
                                : 'bg-muted'
                            }`}
                          >
                            <Rocket
                              className={`w-5 h-5 transition-colors ${
                                selectedCareer === career
                                  ? 'text-primary'
                                  : 'text-muted-foreground'
                              }`}
                            />
                          </div>
                          <span className="text-base">{career}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CircularProgress value={successPotential} />
                          <span className="text-xs text-muted-foreground">
                            Potential
                          </span>
                        </div>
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
            <ChartContainer
              config={chartConfig}
              className="min-h-[200px] w-full"
            >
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
                <Bar
                  dataKey="level"
                  radius={[0, 4, 4, 0]}
                  fill="hsl(var(--primary))"
                />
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
            <p className="text-sm text-muted-foreground">
              {careerRecs.personalityMap}
            </p>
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
              <Badge key={interest} variant="secondary">
                {interest}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card className="shadow-xl shadow-primary/10 sticky top-8">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <Map className="text-primary" /> Your Learning Roadmap
            </CardTitle>
            <CardDescription>
              Your personalized, AI-generated plan to achieve your career goals.
              {selectedCareer && (
                <span className="font-semibold text-primary">{` For: ${selectedCareer}`}</span>
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 mb-6 p-3 bg-muted/50 rounded-lg">
              <Clock className="w-5 h-5 text-primary" />
              <p className="font-semibold text-sm">Choose Your Timeline:</p>
              <div className="flex gap-2">
                {timelineOptions.map(option => (
                  <Button
                    key={option}
                    size="sm"
                    variant={selectedTimeline === option ? 'default' : 'outline'}
                    onClick={() => {
                        if (selectedCareer) {
                            handleGenerateRoadmap(selectedCareer, option)
                        }
                    }}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </div>
            {isLoadingRoadmap ? (
              <div className="flex flex-col items-center justify-center h-96 gap-4 text-muted-foreground">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
                <p className="font-semibold">Generating your roadmap...</p>
                <p className="text-sm">
                  Our AI is crafting the perfect plan for you.
                </p>
              </div>
            ) : clientRoadmap.length > 0 ? (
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
                  type="multiple"
                  className="w-full space-y-2"
                  defaultValue={clientRoadmap.map(p => p.title)}
                >
                  {clientRoadmap.map((phase, phaseIndex) => (
                    <AccordionItem
                      key={phase.title}
                      value={phase.title}
                      className="border-b-0"
                    >
                      <Card className="mb-2 bg-muted/20">
                        <AccordionTrigger className="p-4 text-lg font-semibold hover:no-underline">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-full">
                              <Rocket className="w-5 h-5 text-primary" />
                            </div>
                            {phase.title}
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="p-4 pt-0">
                          <div className="space-y-4">
                            {phase.steps.map((step, stepIndex) => (
                              <div
                                key={step.title}
                                className={`p-4 rounded-md transition-colors ${
                                  step.completed
                                    ? 'bg-primary/5'
                                    : 'bg-background'
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <button
                                    onClick={() =>
                                      handleStepToggle(phaseIndex, stepIndex)
                                    }
                                    className="mt-1"
                                  >
                                    <CheckCircle
                                      className={`w-5 h-5 shrink-0 transition-colors ${
                                        step.completed
                                          ? 'text-primary'
                                          : 'text-muted-foreground/50'
                                      }`}
                                    />
                                  </button>
                                  <div className="flex-1">
                                    <p
                                      className={`font-medium ${
                                        step.completed
                                          ? 'text-muted-foreground line-through'
                                          : ''
                                      }`}
                                    >
                                      {step.title}
                                    </p>
                                    <div className="mt-3 space-y-2">
                                      <h4 className="text-sm font-semibold">
                                        Recommended Resources:
                                      </h4>
                                      <ul className="space-y-2">
                                        {step.resources.map(resource => (
                                          <li
                                            key={resource.url}
                                            className="flex items-center justify-between"
                                          >
                                            <div className="flex items-center gap-2">
                                              {resource.type === 'paid' ? (
                                                <DollarSign className="w-4 h-4 text-amber-500" />
                                              ) : (
                                                <Book className="w-4 h-4 text-green-500" />
                                              )}
                                              <span>{resource.name}</span>
                                            </div>
                                            <Button
                                              variant="ghost"
                                              size="sm"
                                              asChild
                                            >
                                              <Link
                                                href={resource.url}
                                                target="_blank"
                                              >
                                                View
                                                <ExternalLink className="ml-2 h-4 w-4" />
                                              </Link>
                                            </Button>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  </div>
                                </div>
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
