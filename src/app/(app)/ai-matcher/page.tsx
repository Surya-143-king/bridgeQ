
'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { improveMatches, ImproveMatchesInput, ImproveMatchesOutput } from '@/ai/flows/improve-matches';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Lightbulb, Bot, CheckCircle, BrainCircuit, ListChecks, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const formSchema = z.object({
  studentProfile: z.string().min(50, 'Please provide a more detailed student profile.'),
  jobDescription: z.string().min(50, 'Please provide a more detailed job description.'),
  currentMatchScore: z.number().min(0).max(100),
});

export default function AiMatcherPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ImproveMatchesOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentProfile: '',
      jobDescription: '',
      currentMatchScore: 50,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const output = await improveMatches(values);
      setResult(output);
    } catch (e) {
      setError('An error occurred while improving the match. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Header title="AI Matcher" />
      <div className="p-4 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Column */}
        <div className="hidden lg:flex flex-col items-center text-center p-8">
            <div className="relative w-full max-w-md h-80 mb-8">
                <Image
                    src="https://picsum.photos/600/400"
                    alt="AI analyzing connections"
                    fill
                    className="rounded-2xl object-cover shadow-2xl"
                    data-ai-hint="ai connections"
                />
            </div>
            <h2 className="text-3xl font-headline font-bold text-foreground">
                Unlock Perfect Matches with AI
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
                Our advanced AI analyzes student profiles and job descriptions to provide unparalleled insights, ensuring the best fit for both students and startups.
            </p>
        </div>

        {/* Right Column */}
        <div className="w-full">
            <Card className="w-full">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <BrainCircuit className="text-primary"/>
                        Improve Match Analysis
                    </CardTitle>
                    <CardDescription>Use AI to analyze and improve the match between a student and a job.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                        control={form.control}
                        name="studentProfile"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Student Profile</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Paste the student's resume, skills, and interests here..." {...field} rows={6} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="jobDescription"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Job Description</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Paste the job requirements, responsibilities, and company details here..." {...field} rows={6} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                            control={form.control}
                            name="currentMatchScore"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Current Match Score: <span className="font-bold text-primary">{field.value}</span></FormLabel>
                                    <FormControl>
                                        <Slider
                                            min={0}
                                            max={100}
                                            step={1}
                                            value={[field.value]}
                                            onValueChange={(value) => field.onChange(value[0])}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" disabled={isLoading} className="w-full text-lg py-6">
                        {isLoading ? (
                            <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Analyzing...
                            </>
                        ) : (
                            <>
                            <Bot className="mr-2 h-5 w-5" />
                            Improve Match
                            </>
                        )}
                        </Button>
                    </form>
                    </Form>
                </CardContent>
            </Card>

            <div className="mt-8 space-y-8">
                {isLoading && (
                    <Card>
                        <CardContent className="p-6 flex flex-col items-center justify-center h-96">
                            <Loader2 className="h-12 w-12 animate-spin text-primary" />
                            <p className="mt-4 text-muted-foreground">AI is analyzing the profiles...</p>
                        </CardContent>
                    </Card>
                )}

                {result && (
                    <div className="space-y-8 animate-in fade-in-50 duration-500">
                        <Card className="border-primary bg-primary/5">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 font-headline">
                                    <CheckCircle className="text-primary"/>
                                    Improved Match Score
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-6xl font-bold text-primary text-center">{result.improvedMatchScore}<span className="text-2xl text-muted-foreground">/100</span></p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 font-headline">
                                    <ListChecks />
                                    Rationale
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-muted-foreground">
                                <ul className="space-y-2">
                                    {result.rationale.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <ArrowRight className="h-4 w-4 mt-1 text-primary flex-shrink-0"/>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 font-headline">
                                    <Lightbulb />
                                    Suggested Improvements
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-muted-foreground">
                                <ul className="space-y-2">
                                    {result.suggestedImprovements.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <ArrowRight className="h-4 w-4 mt-1 text-primary flex-shrink-0"/>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                )}
                {error && (
                    <Card className="border-destructive">
                        <CardHeader>
                            <CardTitle className="text-destructive font-headline">Error</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>{error}</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
      </div>
    </>
  );
}
