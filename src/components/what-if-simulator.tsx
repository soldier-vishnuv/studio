'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import { Wand2, Loader2, Info } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const timelineOptions = ['3 months', '6 months', '1 year'];

export function WhatIfSimulator() {
  const [skill, setSkill] = useState('');
  const [timeline, setTimeline] = useState(timelineOptions[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);

  const handleSimulate = async () => {
    setIsLoading(true);
    setResult(null);
    // TODO: Connect to actual AI action
    // For now, simulate a delay and show mock data
    await new Promise(resolve => setTimeout(resolve, 1500));
    setResult({
      summary: `Investing ${timeline} in ${skill} could significantly boost your profile for roles that require a blend of your existing skills with this new expertise. It opens up opportunities in high-growth sectors.`,
      emergingRoles: [
        {
          role: 'Cloud Solutions Architect',
          description: 'Combines your existing skills with new cloud expertise.',
        },
        {
          role: 'DevOps Engineer',
          description:
            'Leverages your development background with infrastructure skills.',
        },
        {
          role: 'Data Engineer on Cloud',
          description: 'A specialized role focusing on cloud data pipelines.',
        },
      ],
    });
    setIsLoading(false);
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-2">
          <Wand2 className="text-primary" /> &ldquo;What If&rdquo; Simulator
        </CardTitle>
        <CardDescription>
          See how learning a new skill can transform your career options.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <Input
            placeholder="e.g., Cloud Computing, AI/ML..."
            value={skill}
            onChange={e => setSkill(e.target.value)}
            className="flex-grow"
          />
          <Select value={timeline} onValueChange={setTimeline}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Timeline" />
            </SelectTrigger>
            <SelectContent>
              {timelineOptions.map(t => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleSimulate} disabled={isLoading || !skill}>
          {isLoading ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Wand2 className="w-4 h-4 mr-2" />
          )}
          Simulate Career Impact
        </Button>

        {isLoading && (
          <div className="flex items-center justify-center h-40 gap-2 text-muted-foreground">
            <Loader2 className="w-6 h-6 animate-spin" />
            <p>Analyzing possibilities...</p>
          </div>
        )}

        {result && (
          <div className="mt-6 space-y-4 animate-in fade-in-50">
            <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
              <h3 className="font-semibold flex items-center gap-2">
                <Info className="w-5 h-5 text-primary" />
                Impact Summary
              </h3>
              <p className="text-sm text-primary-foreground/80 mt-1">
                {result.summary}
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Potential New Roles:</h3>
              <ul className="space-y-2">
                {result.emergingRoles.map((role: any) => (
                  <li key={role.role} className="p-3 bg-muted/50 rounded-md">
                    <p className="font-bold">{role.role}</p>
                    <p className="text-sm text-muted-foreground">
                      {role.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
