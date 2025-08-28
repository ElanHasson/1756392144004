import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Mermaid from '../../components/Mermaid';

export default function Slide() {
  const markdown = `- Trigger technical run for “Kubernetes Autoscaling” (research → ideation → generation)- First validation fails: slides[2].references missing; narration not string- Regenerate failing slide only; add citations from Kubernetes/CNCF docs- Critic flags VPA trade-offs; targeted rewrite and re-validate- Final pass: JSON → Renderer + TTS
\`\`\`mermaid
flowchart LR
A["Generate 'Kubernetes Autoscaling' deck"] --> B["Zod validate"]
B --> C{"Errors?"}
C -->|yes| D["Regenerate failing slide(s)"]
D --> B
C -->|no| E["Reflection Critic"]
E -->|rewrite| F["Targeted rewrite"]
F --> B
E -->|ok| G["Render + TTS"]
\`\`\`
\`\`\`ts
import { z } from "zod";

const Ref = z.object({ title: z.string(), url: z.string().url() });
const Slide = z.object({
  title: z.string(),
  bullets: z.array(z.string()).min(3),
  narration: z.string(),
  references: z.array(Ref).min(1)
});
const Presentation = z.object({ slides: z.array(Slide).min(5) });

// First pass: fails validation (slide index 2)
const invalid = {
  slides: [
    /* ...0,1... */,
    { title: "HPA Mechanics",
      bullets: ["Target utilization","Metrics Server","Scaling behavior"],
      narration: 123, // wrong type
      references: []  // missing citations
    }
  ]
};

const res = Presentation.safeParse(invalid);
if (!res.success) {
  console.error(res.error.issues.map(i => \`\${i.path.join(".")}: \${i.message}\`));
  // -> slides.2.narration: Expected string
  // -> slides.2.references: Array must contain at least 1 element(s)
}

// Targeted fix: regenerate only the failing slide
const fixed = structuredClone(invalid);
fixed.slides[2].narration = "HPA compares current vs target via the Metrics API and adjusts replicas.";
fixed.slides[2].references = [
  { title: "K8s HPA", url: "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/" }
];

Presentation.parse(fixed); // passes
\`\`\``;
  
  return (
    <div className="slide markdown-slide">
      <h1>Demo: Generate ‘Kubernetes Autoscaling’ Deck → Fix Schema Errors → Critic Rewrite</h1>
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