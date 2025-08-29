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
    .array(z.string())
    .describe(
      'An array of strings, where each string is a specific point explaining why the match score was adjusted. Focus on specific skills, experience, and qualifications.'
    ),
  suggestedImprovements: z
    .array(z.string())
    .describe(
      'An array of actionable suggestions for the student to improve their profile or skills for a better match.'
    ),
});

export type ImproveMatchesOutput = z.infer<typeof ImproveMatchesOutputSchema>;

export async function improveMatches(input: ImproveMatchesInput): Promise<ImproveMatchesOutput> {
  return improveMatchesFlow(input);
}

const improveMatchesPrompt = ai.definePrompt({
  name: 'improveMatchesPrompt',
  input: {schema: ImproveMatchesInputSchema},
  output: {schema: ImproveMatchesOutputSchema},
  prompt: `You are a senior technical recruiter and career coach specializing in the quantum computing and AI sectors. Your task is to provide a detailed and accurate analysis of the match between a student's profile and a job description.

  Instructions:
  1.  **Analyze Deeply**: Carefully examine the provided Student Profile and Job Description. Identify key skills (both technical and soft), required experience levels, and any stated preferences or qualifications.
  2.  **Score Accurately**: Based on your analysis, provide an 'improvedMatchScore' from 0 to 100. This score should be a realistic reflection of the candidate's fit for the role. Do not just rely on the 'currentMatchScore'.
  3.  **Provide Rationale**: In the 'rationale' array, list the key reasons for your score. Each item in the array should be a concise bullet point. Mention specific skills that are well-aligned and areas where there are gaps.
  4.  **Suggest Improvements**: In the 'suggestedImprovements' array, provide concrete, actionable steps the student can take to become a stronger candidate for this type of role. Suggestions could include learning new skills, gaining specific project experience, or tailoring their resume.

  Student Profile: {{{studentProfile}}}
  Job Description: {{{jobDescription}}}
  Current Match Score: {{{currentMatchScore}}}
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
