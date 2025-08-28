import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Webinar Maker Pro: My first Multi-Agent System',
  description: 'Webinar Maker Pro is a demo I made for generating webinars with a multi-agent system with multiple branches and agent loops, and critics. Here is the journey I chose Webinar Maker Pro as a learning project for a few reasons:\nIt\'s a small problem space: By constraining the system to produce a schema-based output, I can force the LLM to produce the correct output 100% of the time, at least structurally. \nAgent-ize In Phases: Introduce agents into the process over time\nI broke the project down into four themes and implemented subagents that are orchestrated by the parent agent:\nGenerate presentation: responsible for Classification Agent: Classifying the domain of the presentation. This is done to allow for some domain-specific flair-- such as voice selection and other properties.\nThis info later be used for using domain-specialized agents with access to different tools and knowledgebases. Medical might  get access to clinical trial data while technical, GitHub.\nResearch Agent: Used to research the presentation topic.\nWe gather information about the topic. Currently I\'m using a generalized prompt, but this should really be a specialized prompt based on the domain\nIdeation Agent: This agent is responsible for coming up with an outline based on the research.\nScript Writer Agent: This agent is responsible for producing the actual presentation based on the inputs from the other agents\nIt produces the Speaker Notes (stage directions) and the Narration, which is later used to generate audio for each slide\nPresentation Generator Agent: This agent is produces the actual slide contents.\nIt uses Zod schemas to validate the structured output (schema is the presentation spec).\nIf the schema fails validation, we tell the agent and provide the validation errors. It tries again. Continues until it is correct\nReflection Agent: This agent reviews the presentation and provides specific',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}