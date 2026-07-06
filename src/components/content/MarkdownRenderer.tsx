import React from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';

export interface MarkdownRendererProps {
  children: string;
}

/**
 * Intercepta code-fences con lenguaje reservado (```formula, ```contexto-peru)
 * y los pinta con los estilos del design system en vez de un <pre> genérico.
 * Sigue siendo Markdown válido — no se inventa sintaxis nueva.
 */
function CodeBlock({ className, children, ...props }: React.ComponentPropsWithoutRef<'code'>) {
  const match = /language-(\w[\w-]*)/.exec(className ?? '');
  const lang = match?.[1];

  if (lang === 'formula') {
    return (
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-14)',
          background: 'var(--surface-well)',
          border: '1px solid var(--border-hairline)',
          borderLeft: '2px solid var(--brand)',
          borderRadius: 'var(--radius)',
          padding: 'var(--space-4)',
          margin: 'var(--space-4) 0',
          color: 'var(--text-primary)',
          whiteSpace: 'pre-wrap',
        }}
      >
        {children}
      </div>
    );
  }

  if (lang === 'contexto-peru') {
    return (
      <div
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-13)',
          background: 'var(--cyan-a07)',
          border: '1px solid var(--border-soft)',
          borderRadius: 'var(--radius)',
          padding: 'var(--space-4)',
          margin: 'var(--space-4) 0',
          color: 'var(--text-primary)',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: 'var(--brand)',
            letterSpacing: 'var(--tracking-label)',
            textTransform: 'uppercase',
            marginBottom: 6,
          }}
        >
          {'// Contexto Perú'}
        </div>
        {children}
      </div>
    );
  }

  return (
    <code className={className} {...props}>
      {children}
    </code>
  );
}

const components: Components = {
  code: CodeBlock,
};

export function MarkdownRenderer({ children }: MarkdownRendererProps) {
  return (
    <div
      style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--text-body)',
        lineHeight: 'var(--leading-relaxed)',
        color: 'var(--text-primary)',
      }}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
