'use server';
/**
 * @fileOverview An AI agent for analyzing bus incident data and generating summaries and communication messages.
 *
 * - adminIncidentSummaryAndCommunication - A function that handles the incident analysis and communication generation process.
 * - AdminIncidentSummaryAndCommunicationInput - The input type for the adminIncidentSummaryAndCommunication function.
 * - AdminIncidentSummaryAndCommunicationOutput - The return type for the adminIncidentSummaryAndCommunication function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdminIncidentSummaryAndCommunicationInputSchema = z.object({
  incidentType: z.string().describe('The type of incident (e.g., "Accident", "Significant Delay").'),
  busId: z.string().describe('The identifier of the affected bus.'),
  driverName: z.string().describe('The name of the bus driver.'),
  location: z.string().describe('The location where the incident occurred.'),
  timestamp: z.string().describe('The timestamp of the incident in ISO 8601 format.'),
  telemetryData: z.string().describe('Relevant telemetry data from the bus (e.g., speed, braking, etc.).'),
  contextualData: z.string().describe('Additional contextual data related to the incident (e.g., weather, road conditions).'),
  affectedStudents: z.array(z.string()).describe('A list of identifiers for students affected or on the bus.').default([]),
  routeDetails: z.string().describe('Details of the bus route (e.g., "Sathyabama College to City Center").'),
});
export type AdminIncidentSummaryAndCommunicationInput = z.infer<typeof AdminIncidentSummaryAndCommunicationInputSchema>;

const AdminIncidentSummaryAndCommunicationOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the incident.'),
  communicationMessages: z.object({
    students: z.string().describe('A communication message tailored for affected students.'),
    parents: z.string().describe('A communication message tailored for parents of affected students.'),
    collegeStaff: z.string().describe('A communication message tailored for college staff.'),
  }).describe('Tailored communication messages for various stakeholders.'),
});
export type AdminIncidentSummaryAndCommunicationOutput = z.infer<typeof AdminIncidentSummaryAndCommunicationOutputSchema>;

export async function adminIncidentSummaryAndCommunication(
  input: AdminIncidentSummaryAndCommunicationInput
): Promise<AdminIncidentSummaryAndCommunicationOutput> {
  return adminIncidentSummaryAndCommunicationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminIncidentSummaryAndCommunicationPrompt',
  input: {schema: AdminIncidentSummaryAndCommunicationInputSchema},
  output: {schema: AdminIncidentSummaryAndCommunicationOutputSchema},
  prompt: `You are an intelligent incident analysis and communication tool for a college bus tracking system.
Your task is to analyze the provided bus incident data and generate:
1. A concise summary of the incident.
2. Tailored communication messages for different stakeholders: students, parents, and college staff.

Prioritize clarity, accuracy, and empathy in all communications. For students and parents, reassure them about safety and next steps. For college staff, provide factual details and operational impact.

Incident Details:
- Incident Type: {{{incidentType}}}
- Bus ID: {{{busId}}}
- Driver: {{{driverName}}}
- Location: {{{location}}}
- Timestamp: {{{timestamp}}}
- Route: {{{routeDetails}}}
- Telemetry Data: {{{telemetryData}}}
- Contextual Data: {{{contextualData}}}
{{#if affectedStudents.length}}
- Affected Students: {{#each affectedStudents}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/if}}

Please provide the output in a structured JSON format as described by the output schema.
`,
});

const adminIncidentSummaryAndCommunicationFlow = ai.defineFlow(
  {
    name: 'adminIncidentSummaryAndCommunicationFlow',
    inputSchema: AdminIncidentSummaryAndCommunicationInputSchema,
    outputSchema: AdminIncidentSummaryAndCommunicationOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
