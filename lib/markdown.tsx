import React from 'react';
import Link from 'next/link';

interface Heading {
  level: 2 | 3;
  text: string;
  id: string;
}

/** URL-safe anchor id, de-duplicated so repeated headings stay linkable. */
function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') || 'section'
  );
}

function uniqueHeadingId(base: string, seen: Map<string, number>): string {
  const count = seen.get(base) || 0;
  seen.set(base, count + 1);
  return count === 0 ? base : `${base}-${count}`;
}

/** Allow in-site paths, fragments and explicit http(s)/mailto links only. */
function isSafeHref(href: string): boolean {
  if (!href || href.startsWith('//')) return false;
  if (href.startsWith('/') || href.startsWith('#')) return true;
  try {
    const parsed = new URL(href);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

/** Inline markdown: **bold**, *italic*, `code`, [label](href). */
function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const tokenPattern = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokenIndex = 0;

  while ((match = tokenPattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${tokenIndex++}`;

    if (token.startsWith('**')) {
      nodes.push(
        <strong key={key} className="font-semibold text-[var(--ink)]">
          {renderInline(token.slice(2, -2), key)}
        </strong>
      );
    } else if (token.startsWith('`')) {
      nodes.push(
        <code key={key} className="inline-code">
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('[')) {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (!link) {
        nodes.push(token);
      } else {
        const [, label, href] = link;
        const safeHref = href.trim();
        if (!isSafeHref(safeHref)) {
          nodes.push(...renderInline(label, key));
        } else if (safeHref.startsWith('/') || safeHref.startsWith('#')) {
          nodes.push(
            <Link key={key} href={safeHref} className="prose-link">
              {renderInline(label, key)}
            </Link>
          );
        } else if (safeHref.startsWith('mailto:')) {
          nodes.push(
            <a key={key} href={safeHref} className="prose-link">
              {renderInline(label, key)}
            </a>
          );
        } else {
          nodes.push(
            <a key={key} href={safeHref} className="prose-link" target="_blank" rel="noopener noreferrer">
              {renderInline(label, key)}
            </a>
          );
        }
      }
    } else if (token.startsWith('*')) {
      nodes.push(
        <em key={key}>{renderInline(token.slice(1, -1), key)}</em>
      );
    } else {
      nodes.push(token);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

function isTableSeparator(line: string): boolean {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

interface RenderedMarkdown {
  headings: Heading[];
  nodes: React.ReactNode[];
}

/** Small, dependency-free markdown renderer for the constructs used in the notes. */
export function renderMarkdown(content: string): RenderedMarkdown {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const nodes: React.ReactNode[] = [];
  const headings: Heading[] = [];
  const seen = new Map<string, number>();
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === '') {
      i += 1;
      continue;
    }

    // Fenced code block
    if (/^\s*```/.test(line)) {
      const language = line.trim().replace(/^```/, '').trim();
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !/^\s*```/.test(lines[i])) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1; // closing fence
      nodes.push(
        <div key={key++} className="code-block">
          {language && <span className="code-lang">{language}</span>}
          <pre>
            <code>{codeLines.join('\n')}</code>
          </pre>
        </div>
      );
      continue;
    }

    // Heading (## or ###)
    const headingMatch = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line.trim());
    if (headingMatch) {
      const level = headingMatch[1].length as 2 | 3;
      const text = headingMatch[2].trim();
      const id = uniqueHeadingId(slugify(text), seen);
      headings.push({ level, text, id });
      const Tag = level === 2 ? 'h2' : 'h3';
      nodes.push(
        <Tag key={key++} id={id} className={level === 2 ? 'prose-h2' : 'prose-h3'}>
          {renderInline(text, `h-${key}`)}
        </Tag>
      );
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^\s*([-*_])\s*(\1\s*){2,}$/.test(line)) {
      nodes.push(<hr key={key++} className="prose-hr" />);
      i += 1;
      continue;
    }

    // Table
    if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim() !== '') {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      nodes.push(
        <div key={key++} className="table-wrap">
          <table>
            <thead>
              <tr>
                {headers.map((cell, cellIndex) => (
                  <th key={cellIndex} scope="col">
                    {renderInline(cell, `th-${cellIndex}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{renderInline(cell, `td-${rowIndex}-${cellIndex}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Unordered or ordered list
    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const ordered = /^\s*\d+\.\s+/.test(line);
      const items: string[] = [];
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
        let item = lines[i].replace(/^\s*([-*]|\d+\.)\s+/, '');
        i += 1;
        // Continuation lines indented under the item
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
          item += ` ${lines[i].trim()}`;
          i += 1;
        }
        items.push(item);
      }
      const ListTag = ordered ? 'ol' : 'ul';
      nodes.push(
        <ListTag key={key++} className="prose-list">
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item, `li-${key}-${itemIndex}`)}</li>
          ))}
        </ListTag>
      );
      continue;
    }

    // Blockquote
    if (/^\s*>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ''));
        i += 1;
      }
      nodes.push(
        <blockquote key={key++} className="prose-quote">
          {renderInline(quoteLines.join(' '), `q-${key}`)}
        </blockquote>
      );
      continue;
    }

    // Paragraph: consecutive plain lines
    const paragraphLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^\s*```/.test(lines[i]) &&
      !/^(#{2,3})\s+/.test(lines[i].trim()) &&
      !/^\s*([-*]|\d+\.)\s+/.test(lines[i]) &&
      !/^\s*>\s?/.test(lines[i]) &&
      !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      paragraphLines.push(lines[i].trim());
      i += 1;
    }
    if (paragraphLines.length > 0) {
      const paragraphKey = key++;
      nodes.push(<p key={paragraphKey}>{renderInline(paragraphLines.join(' '), `p-${paragraphKey}`)}</p>);
    } else {
      // Defensive progress for any unrecognised line
      nodes.push(<p key={key++}>{renderInline(line, `p-${key}`)}</p>);
      i += 1;
    }
  }

  return { headings, nodes };
}
