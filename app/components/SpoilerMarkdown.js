'use client';
// Shared spoiler + markdown rendering used by HomeClient, ReviewDetail, and admin
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export function SpoilerText({ children }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <span onClick={() => setRevealed(!revealed)}
      className={`cursor-pointer rounded px-0.5 transition-all duration-200 ${revealed ? 'bg-transparent' : 'bg-ink/80 text-transparent select-none hover:bg-ink/60'}`}
      title={revealed ? 'Click to hide' : 'Click to reveal spoiler'}>
      {children}
    </span>
  );
}

export function processSpoilers(text) {
  return (text || '').replace(/\|\|(.+?)\|\|/g, '%%SPOILER_START%%$1%%SPOILER_END%%');
}

export function renderSpoilerChildren(children) {
  if (typeof children === 'string') {
    const parts = children.split(/(%%SPOILER_START%%.*?%%SPOILER_END%%)/g);
    if (parts.length === 1) return children;
    return parts.map((part, i) => {
      const match = part.match(/%%SPOILER_START%%(.+?)%%SPOILER_END%%/);
      if (match) return <SpoilerText key={i}>{match[1]}</SpoilerText>;
      return part;
    });
  }
  if (Array.isArray(children)) {
    return children.map((child, i) => {
      if (typeof child === 'string') return renderSpoilerChildren(child);
      return child;
    });
  }
  return children;
}

// Pre-built markdown components with spoiler support (for card-level rendering)
const mdComponents = {
  p: ({ children }) => <p className="mb-3 leading-relaxed">{renderSpoilerChildren(children)}</p>,
  blockquote: ({ children }) => <blockquote className="border-l-4 border-accent pl-4 my-4 italic text-ink/70">{children}</blockquote>,
  img: ({ src, alt }) => <img src={src} alt={alt || ''} className="rounded-lg shadow-sm max-w-full my-2" style={{ maxHeight: '300px' }} />,
};

export default function SpoilerMarkdown({ children }) {
  return <ReactMarkdown components={mdComponents}>{processSpoilers(children)}</ReactMarkdown>;
}
