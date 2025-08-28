import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Mermaid from '../../components/Mermaid';

export default function Slide() {
  const markdown = `- **Planner → specialists:** Decompose, then route to classification, research, ideation, script, and slide generation with domain tools
- **Structured outputs:** Executors target the PresentationSpec; branches select voice, tools, and policies per domain
- **Validation loop:** Enforce Zod schema; return errors to regenerate with retry caps and budget guards
- **Critic pass:** Review coverage, accuracy, tone; trigger targeted slide-level fixes before render + TTS
\`\`\`ts
import { z } from "zod";
const PresentationSpec = z.object({
  slides: z.array(z.object({
    title: z.string(),
    bullets: z.array(z.string()).min(3),
    narration: z.string(),
    speakerNotes: z.string().optional()
  }))
});

export async function orchestrate(topic: string) {
  const plan = await planner(topic);
  const domain = await classify(plan);
  const research = await researchAgent(topic, domain);
  const outline = await ideationAgent(research);
  let deck: unknown;
  for (let i = 0; i < 3; i++) {
    deck = await presentationGenerator({ outline, research, domain });
    const parsed = PresentationSpec.safeParse(deck);
    if (parsed.success) break;
    await logValidationErrors(parsed.error);
    await targetedRegenerate(parsed.error);
  }
  const review = await critic(deck, { outline, research });
  if (!review.ok) deck = await targetedFix(deck, review.issues);
  return deck;
}
\`\`\`
\`\`\`mermaid
flowchart LR
  Planner["Planner"] --> Specs["Specialists - classify, research, ideate, write"]
  Specs --> Gen["Presentation generator"]
  Gen -->|validate pass| Render["Render + TTS"]
  Gen -->|validate fail| Gen
  Gen --> Critic["Critic"]
  Critic -->|issues| Gen
  Critic -->|ok| Done["Done"]
\`\`\``;
  
  return (
    <div className="slide markdown-slide">
      <h1>From Planner to Critics: Orchestrating Specialized Agents and Loops</h1>
      <ReactMarkdown 
        remarkPlugins={[remarkGfm]}
        components={{
          code({node, inline, className, children, ...props}: any) {
            const match = /language-(\w+)/.exec(className || '');
            const language = match ? match[1] : '';
            
            // Handle inline code
            if (inline) {
              return (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            }
            
            // Handle mermaid diagrams
            if (language === 'mermaid') {
              return (
                <Mermaid chart={String(children).replace(/\n$/, '')} />
              );
            }
            
            // Handle code blocks with syntax highlighting
            if (language) {
              return (
                <SyntaxHighlighter
                  language={language}
                  style={atomDark}
                  showLineNumbers={true}
                  PreTag="div"
                  {...props}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              );
            }
            
            // Default code block without highlighting
            return (
              <pre>
                <code className={className} {...props}>
                  {children}
                </code>
              </pre>
            );
          }
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}