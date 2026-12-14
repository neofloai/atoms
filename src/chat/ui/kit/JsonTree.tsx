import { Box } from '@/src/components/Box';
import { Collapse } from '@/src/components/Collapse';
import { Link } from '@/src/components/Link';
import { Typography } from '@/src/components/Typography';
import { CaretDownIcon } from '@/src/icons/glyphs';
import { border, text } from '@/src/tokens';
import { useMemo, useState, type ReactNode } from 'react';
import { expandJsonStrings } from '../../blocks/format';
import { useLabels } from '../../react/hooks';
import { mode, monoFont, type AtomsTheme } from './tokens';

/** Past this many entries a branch lists the first ones and offers the rest, so a long list opens fast. */
const MAX_ENTRIES_SHOWN = 100;

export interface JsonTreeProps {
  /** Any JSON value. Strings that hold JSON, as a raw response body does, are shown as data. */
  value: unknown;
  /** How many levels start open: `1` opens the top level, `0` starts folded. @default 1 */
  defaultExpandDepth?: number;
  'aria-label'?: string;
}

type Branch = Record<string, unknown> | unknown[];

const isBranch = (value: unknown): value is Branch => typeof value === 'object' && value !== null;

const entriesOf = (value: Branch): [string, unknown][] =>
  Array.isArray(value) ? value.map((v, i) => [String(i), v]) : Object.entries(value);

/** The caret's box. A leaf gets the same box empty, so its key lines up with its siblings'. */
const caretSx = (isOpen: boolean | undefined) => (t: AtomsTheme) => ({
  display: 'inline-flex',
  flexShrink: 0,
  transform: isOpen === false ? 'rotate(-90deg)' : 'none',
  transition: t.transitions.create('transform', { duration: t.transitions.duration.shorter }),
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  ...mode(t, { color: text.default.b3 }),
});

const rowSx = { display: 'flex', alignItems: 'baseline', gap: 0.5, minWidth: 0 } as const;

function Key({ name }: { name: string }) {
  return (
    <Box component="span" sx={(t: AtomsTheme) => ({ flexShrink: 0, ...mode(t, { color: text.default.b3 }) })}>
      {name}:
    </Box>
  );
}

function Leaf({ value }: { value: unknown }) {
  const isLiteral = typeof value === 'number' || typeof value === 'boolean';
  const shown = typeof value === 'string' ? `"${value}"` : value === undefined ? 'undefined' : String(value);
  const color = value === null || value === undefined ? text.default.subtle : isLiteral ? text.primary[2] : text.default.b1;
  return (
    <Box
      component="span"
      sx={(t: AtomsTheme) => ({ minWidth: 0, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', ...mode(t, { color }) })}
    >
      {shown}
    </Box>
  );
}

function JsonNode({ name, value, depth, openDepth }: { name?: string; value: unknown; depth: number; openDepth: number }) {
  const labels = useLabels();
  const [isOpen, setIsOpen] = useState(depth < openDepth);
  const [isShowingAll, setIsShowingAll] = useState(false);

  if (!isBranch(value)) {
    return (
      <Box component="li" sx={{ ...rowSx, listStyle: 'none' }}>
        <Box component="span" aria-hidden sx={caretSx(undefined)}>
          <CaretDownIcon size={12} style={{ visibility: 'hidden' }} />
        </Box>
        {name !== undefined ? <Key name={name} /> : null}
        <Leaf value={value} />
      </Box>
    );
  }

  const entries = entriesOf(value);
  const shown = isShowingAll ? entries : entries.slice(0, MAX_ENTRIES_SHOWN);
  const [opening, closing] = Array.isArray(value) ? ['[', ']'] : ['{', '}'];
  return (
    <Box component="li" sx={{ listStyle: 'none' }}>
      <Box
        component="button"
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        sx={(t: AtomsTheme) => ({
          ...rowSx,
          p: 0,
          m: 0,
          border: 0,
          borderRadius: 0.5,
          background: 'none',
          font: 'inherit',
          color: 'inherit',
          textAlign: 'left',
          cursor: 'pointer',
          '&:focus-visible': { outline: '2px solid', outlineOffset: 1, ...mode(t, { outlineColor: border.primary.focus }) },
        })}
      >
        <Box component="span" aria-hidden sx={caretSx(isOpen)}>
          <CaretDownIcon size={12} />
        </Box>
        {name !== undefined ? <Key name={name} /> : null}
        <Box component="span" sx={(t: AtomsTheme) => mode(t, { color: text.default.b3 })}>
          {`${opening} ${labels.jsonEntries(entries.length)} ${closing}`}
        </Box>
      </Box>
      <Collapse in={isOpen} unmountOnExit>
        <Box component="ul" sx={{ m: 0, p: 0, pl: 2 }}>
          {shown.map(([key, child]) => (
            <JsonNode key={key} name={key} value={child} depth={depth + 1} openDepth={openDepth} />
          ))}
          {entries.length > shown.length ? (
            <Box component="li" sx={{ ...rowSx, listStyle: 'none' }}>
              <Box component="span" aria-hidden sx={caretSx(undefined)}>
                <CaretDownIcon size={12} style={{ visibility: 'hidden' }} />
              </Box>
              <Link component="button" type="button" onClick={() => setIsShowingAll(true)}>
                {labels.jsonMoreEntries(entries.length - shown.length)}
              </Link>
            </Box>
          ) : null}
        </Box>
      </Collapse>
    </Box>
  );
}

/**
 * A JSON value as a tree: each object and list folds open with Atoms' `Collapse` and says how many
 * entries it holds, the top levels open first. Strings that hold JSON are expanded, so a raw
 * response body reads as data.
 *
 * ```tsx
 * <JsonTree value={payload} defaultExpandDepth={2} aria-label="Payload" />
 * ```
 */
export function JsonTree({ value, defaultExpandDepth = 1, 'aria-label': ariaLabel }: JsonTreeProps): ReactNode {
  const data = useMemo(() => expandJsonStrings(value), [value]);
  return (
    <Typography
      variant="body2"
      component="ul"
      aria-label={ariaLabel}
      sx={{ m: 0, p: 0, fontFamily: monoFont, display: 'flex', flexDirection: 'column' }}
    >
      <JsonNode value={data} depth={0} openDepth={defaultExpandDepth} />
    </Typography>
  );
}
