import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Mermaid from '../../components/Mermaid';

export default function Slide() {
  const markdown = `- Implement: Define a strict PresentationSpec in Zod; orchestrate parent + subagents; enable validation and retry caps
- Observe: Add tracing (OpenTelemetry/LangSmith); log schema pass/fail; track validity rate, citation completeness, cost/latency
- Extend: Route by domain; connect RAG to your docs/GitHub; apply style guides and domain policies/disclaimers
- Ship: Cache intermediate artifacts; parallelize slide-level tasks; add an evaluation harness with golden topics
\`\`\`ts
import { z } from "zod";

const PresentationSpec = z.object({
  metadata: z.object({
    topic: z.string(),
    domain: z.enum(["technical","medical","business"]) 
  }),
  slides: z.array(z.object({
    title: z.string(),
    bullets: z.array(z.string()).min(3).max(5),
    narration: z.string(),
    speakerNotes: z.string(),
    references: z.array(z.string()).min(1)
  })).min(5)
});

export async function generateWithValidation(generate: (args?: any)=>Promise<any>, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    const draft = await generate();
    const parsed = PresentationSpec.safeParse(draft);
    if (parsed.success) return parsed.data;
    await generate({ fix: { schemaErrors: parsed.error.flatten() } }); // feedback loop
  }
  throw new Error("Zod validation failed after retries");
}
\`\`\`
\`\`\`mermaid
flowchart TD
I["Implement: schema + agent graph"]
V["Zod validation loop"]
R["Reflection critic loop"]
O["Observe: tracing + metrics"]
E["Extend: domain routers + RAG"]
S["Ship: cache + eval harness"]
I --> V
I --> R
I --> O --> E --> S
\`\`\``;
  
  return (
    <div className="slide markdown-slide">
      <h1>Actionable Next Steps: Implement, Observe, and Extend to Your Data</h1>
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