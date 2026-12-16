export const CYCLEA_RICH_COLORS = [
  'glacier',
  'sky',
  'lavender',
  'rose',
  'bright_rose',
  'pearl',
] as const;

export type CycleaRichColor = (typeof CYCLEA_RICH_COLORS)[number];

export type MadovaSegmentKind = 'text' | 'highlight' | 'big' | 'editorial';

export interface MadovaRichSegment {
  id: string;
  kind: MadovaSegmentKind;
  color: CycleaRichColor;
  text: string;
  closed: boolean;
}

export interface CycleaRichColorTheme {
  underlineHex: string;
  underlineDarkHex: string;
  washClass: string;
  accentTextClass: string;
}

export const CYCLEA_RICH_COLOR_STYLES: Record<CycleaRichColor, CycleaRichColorTheme> = {
  glacier: {
    underlineHex: '#83B9E0',
    underlineDarkHex: '#B9DDF2',
    washClass: 'bg-[#B9DDF2]/28 dark:bg-[#B9DDF2]/14',
    accentTextClass: 'text-[#1E4463] dark:text-[#B9DDF2]',
  },
  sky: {
    underlineHex: '#83B9E0',
    underlineDarkHex: '#83B9E0',
    washClass: 'bg-[#83B9E0]/24 dark:bg-[#83B9E0]/16',
    accentTextClass: 'text-[#1E4463] dark:text-[#9FD0F2]',
  },
  lavender: {
    underlineHex: '#B69EE0',
    underlineDarkHex: '#D9C9F0',
    washClass: 'bg-[#D9C9F0]/34 dark:bg-[#D9C9F0]/16',
    accentTextClass: 'text-[#3C2D5C] dark:text-[#D9C9F0]',
  },
  rose: {
    underlineHex: '#EBA8D1',
    underlineDarkHex: '#F2C6DE',
    washClass: 'bg-[#F2C6DE]/36 dark:bg-[#F2C6DE]/16',
    accentTextClass: 'text-[#5B2947] dark:text-[#F2C6DE]',
  },
  bright_rose: {
    underlineHex: '#EBA8D1',
    underlineDarkHex: '#EBA8D1',
    washClass: 'bg-[#EBA8D1]/30 dark:bg-[#EBA8D1]/16',
    accentTextClass: 'text-[#5B2947] dark:text-[#EBA8D1]',
  },
  pearl: {
    underlineHex: '#DCE2EC',
    underlineDarkHex: '#F8F7FC',
    washClass: 'bg-[#F8F7FC]/62 dark:bg-[#F8F7FC]/12',
    accentTextClass: 'text-[#20212B] dark:text-[#F8F7FC]',
  },
};

const VALID_COLOR_SET = new Set<string>(CYCLEA_RICH_COLORS);

const TAG_KIND_MAP: Record<string, { kind: Exclude<MadovaSegmentKind, 'text'>; defaultColor: CycleaRichColor }> = {
  hl: { kind: 'highlight', defaultColor: 'rose' },
  big: { kind: 'big', defaultColor: 'sky' },
  editorial: { kind: 'editorial', defaultColor: 'lavender' },
};

export function validateCycleaRichColor(
  candidate: string | undefined,
  fallback: CycleaRichColor = 'lavender'
): CycleaRichColor {
  if (!candidate) return fallback;
  const normalized = candidate.trim().toLowerCase();
  if (VALID_COLOR_SET.has(normalized)) {
    return normalized as CycleaRichColor;
  }
  return fallback;
}

/**
 * Strips Cyclea inline typographic tags into clean plain text (e.g. for clipboard copy or metadata).
 */
export function stripMadovaFormatting(raw: string): string {
  return raw
    .replace(/\[\[(?:\/)?(?:hl|big|editorial)(?::[a-z_]+)?\]\]/gi, '')
    .replace(/\[\[[^\]]*$/g, '')
    .trim();
}

/**
 * Safely parses Madova structured inline typography tags (`[[hl:color]]`, `[[big:color]]`, `[[editorial:color]]`)
 * into validated segments. Unauthorized colors fall back to Cyclea palette defaults; no raw HTML is ever parsed.
 * While `isStreaming` is true, partial trailing `[[...` markers are suppressed until closed and opened blocks stream smoothly.
 */
export function parseMadovaRichSegments(
  rawInput: string,
  isStreaming = false
): MadovaRichSegment[] {
  if (!rawInput) return [];

  let working = rawInput;
  if (isStreaming) {
    // Hide partial incomplete tag token at the tail during streaming (e.g. "[[hl:lav" or "[[/hl")
    const openIdx = working.lastIndexOf('[[');
    if (openIdx >= 0) {
      const closeIdx = working.indexOf(']]', openIdx);
      if (closeIdx < 0) {
        working = working.slice(0, openIdx);
      }
    }
  }

  const segments: MadovaRichSegment[] = [];
  const tokenRegex = /\[\[(\/?)(hl|big|editorial)(?::([a-z0-9_#-]+))?\]\]/gi;

  let activeKind: Exclude<MadovaSegmentKind, 'text'> | null = null;
  let activeColor: CycleaRichColor = 'lavender';
  let cursor = 0;
  let segIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = tokenRegex.exec(working)) !== null) {
    const [fullToken, closingSlash, rawTagName, rawColor] = match;
    const tagDef = TAG_KIND_MAP[rawTagName.toLowerCase()];
    if (!tagDef) continue;

    const beforeText = working.slice(cursor, match.index);
    if (beforeText.length > 0) {
      segments.push({
        id: `seg-${segIndex++}`,
        kind: activeKind || 'text',
        color: activeKind ? activeColor : 'pearl',
        text: beforeText,
        closed: true,
      });
    }

    if (closingSlash === '/') {
      activeKind = null;
    } else {
      activeKind = tagDef.kind;
      activeColor = validateCycleaRichColor(rawColor, tagDef.defaultColor);
    }

    cursor = match.index + fullToken.length;
  }

  const remaining = working.slice(cursor);
  if (remaining.length > 0) {
    segments.push({
      id: `seg-${segIndex++}`,
      kind: activeKind || 'text',
      color: activeKind ? activeColor : 'pearl',
      text: remaining,
      closed: !isStreaming || activeKind === null,
    });
  }

  return segments;
}
