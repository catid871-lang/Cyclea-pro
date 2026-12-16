import { useMemo } from 'react';
import {
  CYCLEA_RICH_COLOR_STYLES,
  parseMadovaRichSegments,
  type MadovaRichSegment,
} from '../../shared/madovaRichText';
import { useTheme } from '../../context/ThemeContext';

interface MadovaRichMessageProps {
  content: string;
  isStreaming?: boolean;
}

function renderSegment(
  seg: MadovaRichSegment,
  resolvedTheme: 'light' | 'dark',
  reducedMotion: boolean
) {
  const theme = CYCLEA_RICH_COLOR_STYLES[seg.color];
  const underlineColor =
    resolvedTheme === 'dark' ? theme.underlineDarkHex : theme.underlineHex;
  const animClass = reducedMotion ? '' : 'madova-segment-reveal';
  const lineAnimClass = reducedMotion ? '' : 'madova-underline-draw';

  if (seg.kind === 'editorial') {
    return (
      <span
        key={seg.id}
        className={`relative inline-block my-1.5 pb-1 font-editorial text-[23px] sm:text-[26px] font-semibold tracking-tight leading-[1.22] ${theme.accentTextClass} ${animClass}`}
      >
        <span className="relative z-10">{seg.text}</span>
        <span
          aria-hidden="true"
          style={{ backgroundColor: underlineColor }}
          className={`block mt-0.5 h-[2.5px] w-full rounded-full ${lineAnimClass}`}
        />
      </span>
    );
  }

  if (seg.kind === 'big') {
    return (
      <span
        key={seg.id}
        className={`relative inline-block my-0.5 pb-0.5 font-secondary text-[17.5px] sm:text-[19px] font-semibold leading-[1.45] ${theme.accentTextClass} ${animClass}`}
      >
        <span className="relative z-10">{seg.text}</span>
        <span
          aria-hidden="true"
          style={{ backgroundColor: underlineColor }}
          className={`block mt-0.5 h-[2px] w-full rounded-full opacity-90 ${lineAnimClass}`}
        />
      </span>
    );
  }

  if (seg.kind === 'highlight') {
    return (
      <span
        key={seg.id}
        className={`relative inline-block mx-0.5 px-1.5 py-0.5 rounded-lg font-semibold ${theme.washClass} ${theme.accentTextClass} ${animClass}`}
      >
        <span className="relative z-10">{seg.text}</span>
        <span
          aria-hidden="true"
          style={{ backgroundColor: underlineColor }}
          className={`absolute left-1.5 right-1.5 bottom-[2px] h-[2px] rounded-full ${lineAnimClass}`}
        />
      </span>
    );
  }

  return (
    <span key={seg.id} className={animClass}>
      {seg.text}
    </span>
  );
}

/**
 * Renders Madova's responses with staged typographic hierarchy, validated Cyclea colors,
 * animated progressive underlines, and zero unsafe HTML injection.
 */
export function MadovaRichMessage({
  content,
  isStreaming = false,
}: MadovaRichMessageProps) {
  const { resolvedTheme, reducedMotion } = useTheme();

  const segments = useMemo(
    () => parseMadovaRichSegments(content, isStreaming),
    [content, isStreaming]
  );

  // Group segments into visual paragraphs split on explicit newlines while preserving inline flow
  const lines = useMemo(() => {
    const result: MadovaRichSegment[][] = [[]];
    for (const seg of segments) {
      const parts = seg.text.split('\n');
      parts.forEach((part, idx) => {
        if (idx > 0) {
          result.push([]);
        }
        if (part.length > 0) {
          result[result.length - 1].push({
            ...seg,
            id: `${seg.id}-${idx}`,
            text: part,
          });
        }
      });
    }
    return result;
  }, [segments]);

  return (
    <div className="space-y-2.5 text-[15px] sm:text-[15.5px] leading-[1.7] text-[#20212B] dark:text-[#F8F7FC]">
      {lines.map((lineSegs, idx) => {
        if (lineSegs.length === 0) {
          return <div key={`sp-${idx}`} className="h-1" aria-hidden="true" />;
        }

        const isLastLine = idx === lines.length - 1;
        return (
          <p key={`ln-${idx}`} className="break-words">
            {lineSegs.map((seg) => renderSegment(seg, resolvedTheme, reducedMotion))}
            {isStreaming && isLastLine && (
              <span
                aria-hidden="true"
                className="inline-block ml-1.5 h-4 w-1.5 align-middle rounded-full bg-[#83B9E0] dark:bg-[#B9DDF2] animate-pulse"
              />
            )}
          </p>
        );
      })}
    </div>
  );
}
