import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Mermaid from '../../components/Mermaid';

export default function Slide() {
  const markdown = `- **Schema-first contract**: a Zod-based **PresentationSpec** drives all agents and the renderer/TTS
- **Deterministic structure**: JSON mode + \`safeParse\` + capped retries → 100% structural correctness
- **Error feedback loop**: return Zod errors to the **Presentation Generator Agent**; regenerate only invalid slides
- **Domain branches, stable spec**: tools/voice vary by domain; schema stays constant
- **Observability**: track pass rate, retry count, and error types to harden prompts
\`\`\`ts
import { z } from "zod";

const Slide = z.object({
  title: z.string().min(1),
  bullets: z.array(z.string()).min(3).max(5),
  narration: z.string().min(1),
  speakerNotes: z.string().min(1),
  references: z.array(z.string()).min(1)
});

export const PresentationSpec = z.object({
  domain: z.enum(["technical", "medical", "business"]),
  voice: z.string(),
  slides: z.array(Slide).min(5).max(12)
});

// Validation + targeted repair
const result = PresentationSpec.safeParse(modelOutput);
if (!result.success) {
  const errors = result.error.flatten();
  // send \`errors\` to the Presentation Generator Agent to regenerate only invalid slides
}
\`\`\`
\`\`\`mermaid
flowchart TD
Gen[Presentation Generator] --> Val["Zod schema validation"]
Val -->|ok| Out["Slides JSON to Renderer/TTS"]
Val -->|errors| Err["Validation errors"]
Err --> Fix["Targeted regeneration"]
Fix --> Gen
\`\`\``;
  
  return (
    <div className="slide markdown-slide">
      <h1>Schema‑First Design: Constraining Outputs with Zod for Predictable Slides</h1>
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