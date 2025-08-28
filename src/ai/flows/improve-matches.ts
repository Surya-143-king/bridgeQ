// src/ai/flows/improve-matches.ts
'use server';

/**
 * @fileOverview A flow to improve job matching quality using AI analysis.
 *
 * - improveMatches - Function to enhance job/student matches.
 * - ImproveMatchesInput - Input type for improveMatches function.
 * - ImproveMatchesOutput - Return type for improveMatches function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveMatchesInputSchema = z.object({
  studentProfile: z
    .string()
    .describe('Detailed profile of the student including skills, experience, and preferences.'),
  jobDescription: z
    .string()
    .describe('Detailed job description including required skills, experience, and company information.'),
  currentMatchScore: z
    .number()
    .describe('The current match score between the student and the job (0-100).'),
});

export type ImproveMatchesInput = z.infer<typeof ImproveMatchesInputSchema>;

const ImproveMatchesOutputSchema = z.object({
  improvedMatchScore: z
    .number()
    .describe('The AI-improved match score between the student and the job (0-100).'),
  rationale: z
    .string()
    .describe('Explanation of why the match score was adjusted, including specific skills and experience factors.'),
  suggestedImprovements:
    z.string().describe('Suggestions for the student to improve their profile or skills for a better match.'),
});

export type ImproveMatchesOutput = z.infer<typeof ImproveMatchesOutputSchema>;

export async function improveMatches(input: ImproveMatchesInput): Promise<ImproveMatchesOutput> {
  return improveMatchesFlow(input);
}

const improveMatchesPrompt = ai.definePrompt({
  name: 'improveMatchesPrompt',
  input: {schema: ImproveMatchesInputSchema},
  output: {schema: ImproveMatchesOutputSchema},
  prompt: `You are an AI-powered matchmaker specializing in connecting students with jobs and internships.

  Analyze the student profile and job description to determine the quality of the match.
  Consider skills, experience, and preferences of both the student and the job requirements.

  Provide an improved match score based on your analysis.
  Explain the reasoning behind the adjusted score, focusing on specific skills and experience factors.
  Suggest improvements for the student to enhance their profile or skills for a better match.

  Student Profile: {{{studentProfile}}}
  Job Description: {{{jobDescription}}}
  Current Match Score: {{{currentMatchScore}}}

  Ensure that the improvedMatchScore is a number between 0 and 100.
  `,
});

const improveMatchesFlow = ai.defineFlow(
  {
    name: 'improveMatchesFlow',
    inputSchema: ImproveMatchesInputSchema,
    outputSchema: ImproveMatchesOutputSchema,
  },
  async input => {
    const {output} = await improveMatchesPrompt(input);
    return output!;
  }
);

