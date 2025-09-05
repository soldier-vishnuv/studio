'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Bot,
  BrainCircuit,
  ClipboardList,
  Heart,
  Loader2,
  Sparkles,
  User,
  Users,
  Code,
  BookOpen,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import type { AssessmentSubmitData } from '@/lib/types';
import { useState } from 'react';
import { Input } from './ui/input';

const formSchema = z.object({
  q1: z.string().min(1, 'Please select an option.'),
  q2: z.string().min(1, 'Please select an option.'),
  q3: z.string().min(1, 'Please select an option.'),
  q4: z.string().min(1, 'Please select an option.'),
  q5: z.string().min(1, 'Please select an option.'),
  lifeSkills: z.array(z.string()).refine(value => value.some(item => item), {
    message: 'You have to select at least one item.',
  }),
  techSkills: z.string().min(3, 'Please list at least one skill.'),
  interests: z.array(z.string()).refine(value => value.some(item => item), {
    message: 'You have to select at least one item.',
  }),
  experience: z.string().optional(),
  learningStyle: z.string().min(1, 'Please select your preferred learning style.'),
});

type AssessmentFormProps = {
  onSubmit: (data: AssessmentSubmitData) => void;
};

const questions = [
  {
    name: 'q1',
    label: 'When working on a project, do you prefer:',
    options: [
      {
        value: 'A structured plan with clear steps.',
        trait: 'conscientious and detail-oriented',
      },
      {
        value: 'A flexible approach where you can improvise.',
        trait: 'adaptable and open to new ideas',
      },
    ],
  },
  {
    name: 'q2',
    label: 'In a social setting, are you more likely to:',
    options: [
      {
        value: 'Start conversations with new people.',
        trait: 'extroverted and sociable',
      },
      {
        value: 'Listen and observe from the sidelines.',
        trait: 'introverted and observant',
      },
    ],
  },
  {
    name: 'q3',
    label: 'When faced with a problem, do you rely more on:',
    options: [
      { value: 'Logic and data to find a solution.', trait: 'analytical' },
      {
        value: 'Empathy and how the solution affects others.',
        trait: 'empathetic and collaborative',
      },
    ],
  },
  {
    name: 'q4',
    label: 'Do you enjoy tasks that are:',
    options: [
      {
        value: 'Creative and require imagination.',
        trait: 'creative and imaginative',
      },
      {
        value: 'Practical and have tangible results.',
        trait: 'practical and results-driven',
      },
    ],
  },
  {
    name: 'q5',
    label: 'How do you handle stress?',
    options: [
      { value: 'I remain calm and composed.', trait: 'emotionally stable' },
      {
        value: 'I can get easily overwhelmed or anxious.',
        trait: 'sensitive to pressure',
      },
    ],
  },
] as const;

const lifeSkillsItems = [
  { id: 'communication', label: 'Communication' },
  { id: 'teamwork', label: 'Teamwork' },
  { id: 'adaptability', label: 'Adaptability' },
  { id: 'problem-solving', label: 'Problem Solving' },
] as const;

const interestItems = [
    { id: 'social-impact', label: 'Social Impact' },
    { id: 'entrepreneurship', label: 'Entrepreneurship' },
    { id: 'research', label: 'Research' },
    { id: 'corporate', label: 'Corporate' },
]

export default function AssessmentForm({ onSubmit }: AssessmentFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      q1: '',
      q2: '',
      q3: '',
      q4: '',
      q5: '',
      lifeSkills: [],
      techSkills: '',
      interests: [],
      experience: '',
      learningStyle: '',
    },
  });

  async function handleFormSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    const traitMap = Object.fromEntries(
      questions.flatMap(q =>
        q.options.map(opt => [opt.value, opt.trait])
      )
    );

    const personalityTraits = `This person is ${traitMap[values.q1]}, ${
      traitMap[values.q2]
    }, ${traitMap[values.q3]}, ${traitMap[values.q4]}, and ${
      traitMap[values.q5]
    }.`;
    const userSkills = values.techSkills.split(',').map(s => s.trim());

    await onSubmit({
      personalityTraits,
      userSkills,
      lifeSkills: values.lifeSkills,
      interests: values.interests,
      userExperience: values.experience || 'No prior experience provided.',
      learningStyle: values.learningStyle,
    });
    // setIsSubmitting(false) is not called to keep the button in loading state until dashboard loads
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card className="shadow-2xl shadow-primary/10">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-full bg-primary/10 border border-primary/20">
              <BrainCircuit className="w-6 h-6 text-primary" />
            </div>
            <div>
              <CardTitle className="font-headline text-3xl">
                Discover Your Career Path
              </CardTitle>
              <CardDescription>
                Answer a few questions to get personalized, AI-powered career
                recommendations.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleFormSubmit)}>
            <CardContent className="space-y-8">
              <div className="space-y-6 p-6 rounded-lg border bg-card">
                <h3 className="flex items-center gap-2 font-semibold text-lg">
                  <User className="w-5 h-5" /> Psychometric Test
                </h3>
                {questions.map(q => (
                  <FormField
                    key={q.name}
                    control={form.control}
                    name={q.name}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{q.label}</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select an option" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {q.options.map(opt => (
                              <SelectItem key={opt.value} value={opt.value}>
                                {opt.value}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
              </div>

              <div className="space-y-6 p-6 rounded-lg border bg-card">
                <h3 className="flex items-center gap-2 font-semibold text-lg">
                  <Users className="w-5 h-5" /> Life Skills Evaluation
                </h3>
                <FormField
                  control={form.control}
                  name="lifeSkills"
                  render={() => (
                    <FormItem>
                       <FormDescription>
                        Select the life skills that you are most confident in.
                      </FormDescription>
                      {lifeSkillsItems.map(item => (
                        <FormField
                          key={item.id}
                          control={form.control}
                          name="lifeSkills"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={item.id}
                                className="flex flex-row items-start space-x-3 space-y-0"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(item.id)}
                                    onCheckedChange={checked => {
                                      return checked
                                        ? field.onChange([
                                            ...field.value,
                                            item.id,
                                          ])
                                        : field.onChange(
                                            field.value?.filter(
                                              value => value !== item.id
                                            )
                                          );
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  {item.label}
                                </FormLabel>
                              </FormItem>
                            );
                          }}
                        />
                      ))}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

               <div className="space-y-6 p-6 rounded-lg border bg-card">
                <h3 className="flex items-center gap-2 font-semibold text-lg">
                  <Heart className="w-5 h-5" /> Interest & Values Survey
                </h3>
                <FormField
                  control={form.control}
                  name="interests"
                  render={() => (
                    <FormItem>
                       <FormDescription>
                        What kind of work are you passionate about?
                      </FormDescription>
                      {interestItems.map(item => (
                        <FormField
                          key={item.id}
                          control={form.control}
                          name="interests"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={item.id}
                                className="flex flex-row items-start space-x-3 space-y-0"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(item.id)}
                                    onCheckedChange={checked => {
                                      return checked
                                        ? field.onChange([
                                            ...field.value,
                                            item.id,
                                          ])
                                        : field.onChange(
                                            field.value?.filter(
                                              value => value !== item.id
                                            )
                                          );
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  {item.label}
                                </FormLabel>
                              </FormItem>
                            );
                          }}
                        />
                      ))}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-6 p-6 rounded-lg border bg-card">
                <h3 className="flex items-center gap-2 font-semibold text-lg">
                  <Code className="w-5 h-5" /> Tech Skills Baseline
                </h3>
                <FormField
                  control={form.control}
                  name="techSkills"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Technical Skills</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g. JavaScript, Python, Data Analysis, Digital Marketing"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        List your technical skills, separated by commas.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-6 p-6 rounded-lg border bg-card">
                <h3 className="flex items-center gap-2 font-semibold text-lg">
                  <ClipboardList className="w-5 h-5" /> Your Experience
                </h3>
                <FormField
                  control={form.control}
                  name="experience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Experience (Optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Briefly describe your work or project experience."
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <div className="space-y-6 p-6 rounded-lg border bg-card">
                <h3 className="flex items-center gap-2 font-semibold text-lg">
                  <BookOpen className="w-5 h-5" /> Learning Style
                </h3>
                 <FormField
                    control={form.control}
                    name="learningStyle"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>How do you prefer to learn?</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your learning style" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="visual">Visual (videos, diagrams)</SelectItem>
                            <SelectItem value="practical">Practical (hands-on projects, coding)</SelectItem>
                            <SelectItem value="theory-oriented">Theory-oriented (reading, articles)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
              </div>

            </CardContent>
            <CardFooter className="flex-col gap-4 items-stretch">
              <Button
                type="submit"
                size="lg"
                className="w-full font-bold text-base"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-5 w-5" />
                )}
                Generate My Career Map
              </Button>
              <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1.5">
                <Bot className="w-3 h-3" /> Your results are generated by AI and
                should be used as a guide.
              </p>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
