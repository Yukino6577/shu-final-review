import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
  block?: boolean;
}

interface Token {
  type: 'text' | 'inline' | 'display' | 'boldToggle' | 'newline';
  value: string;
}

function tokenizeMath(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  let buffer = '';

  const flush = () => {
    if (buffer) {
      tokens.push({ type: 'text', value: buffer });
      buffer = '';
    }
  };

  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      buffer += '$';
      i += 2;
      continue;
    }
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        flush();
        tokens.push({ type: 'display', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }
    if (input[i] === '$') {
      let end = i + 1;
      while (end < input.length) {
        if (input[end] === '\\') {
          end += 2;
          continue;
        }
        if (input[end] === '$') break;
        end++;
      }
      if (end < input.length && input[end] === '$') {
        flush();
        tokens.push({ type: 'inline', value: input.slice(i + 1, end).trim() });
        i = end + 1;
        continue;
      }
    }
    if (input[i] === '*' && input[i + 1] === '*') {
      flush();
      tokens.push({ type: 'boldToggle', value: '' });
      i += 2;
      continue;
    }
    if (input[i] === '\n') {
      flush();
      tokens.push({ type: 'newline', value: '' });
      i += 1;
      continue;
    }
    buffer += input[i];
    i++;
  }
  flush();
  return tokens;
}

function renderLatex(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return latex;
  }
}

export const MathText: React.FC<MathTextProps> = ({ text, className, block = false }) => {
  const nodes = useMemo(() => {
    const tokens = tokenizeMath(text);
    const out: React.ReactNode[] = [];
    let boldBuf: React.ReactNode[] | null = null;
    let key = 0;

    const pushNode = (node: React.ReactNode) => {
      if (boldBuf) {
        boldBuf.push(node);
      } else {
        out.push(node);
      }
    };

    const closeBold = () => {
      if (boldBuf) {
        out.push(<strong key={`b-${key++}`}>{boldBuf}</strong>);
        boldBuf = null;
      }
    };

    for (const tok of tokens) {
      if (tok.type === 'boldToggle') {
        if (boldBuf) {
          closeBold();
        } else {
          boldBuf = [];
        }
        continue;
      }
      if (tok.type === 'display') {
        closeBold();
        out.push(
          <div
            key={`d-${key++}`}
            className="math-display"
            dangerouslySetInnerHTML={{ __html: renderLatex(tok.value, true) }}
          />
        );
        continue;
      }
      if (tok.type === 'inline') {
        pushNode(
          <span
            key={`i-${key++}`}
            className="math-inline"
            dangerouslySetInnerHTML={{ __html: renderLatex(tok.value, false) }}
          />
        );
        continue;
      }
      if (tok.type === 'newline') {
        closeBold();
        out.push(<br key={`br-${key++}`} />);
        continue;
      }
      pushNode(<React.Fragment key={`t-${key++}`}>{tok.value}</React.Fragment>);
    }

    // If an unmatched boldToggle occurred, flush content as plain text with leading **
    if (boldBuf) {
      out.push(<React.Fragment key={`ub-${key++}`}>{'**'}</React.Fragment>);
      out.push(...boldBuf);
    }

    return out;
  }, [text]);

  if (block) {
    return <div className={className ? `math-text ${className}` : 'math-text'}>{nodes}</div>;
  }
  return <span className={className ? `math-text ${className}` : 'math-text'}>{nodes}</span>;
};

export const FormulaBlock: React.FC<{ latex: string; className?: string }> = ({
  latex,
  className,
}) => {
  const html = useMemo(() => renderLatex(latex, true), [latex]);
  return (
    <div
      className={className ? `formula-render ${className}` : 'formula-render'}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
