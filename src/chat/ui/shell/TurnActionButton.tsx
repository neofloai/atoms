import { Box } from '@/src/components/Box';
import { Tooltip } from '@/src/components/Tooltip';
import { border, icon as iconTokens, radius, surface } from '@/src/tokens';
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { mode, type AtomsTheme } from '../kit/tokens';

/**
 * A small icon button for the row under an answer (Figma: 14px glyphs on a 22px target). Use it
 * for buttons of your own in `turnActions.extra`, so they line up with the built-in ones.
 */
export const TurnActionButton = forwardRef<
  HTMLButtonElement,
  ButtonHTMLAttributes<HTMLButtonElement> & { label: string; pressed?: boolean; children: ReactNode }
>(function TurnActionButton({ label, pressed, children, ...props }, ref) {
  return (
    <Tooltip title={label}>
      <Box
        component="button"
        ref={ref}
        type="button"
        aria-label={label}
        aria-pressed={pressed}
        {...props}
        sx={(t: AtomsTheme) => ({
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 0.5,
          m: 0,
          border: 0,
          borderRadius: `${radius.xs}px`,
          background: 'transparent',
          cursor: 'pointer',
          '& svg': { width: 14, height: 14 },
          ...mode(t, { color: pressed ? iconTokens.default.b1 : iconTokens.default.b2 }),
          '&:hover': mode(t, { backgroundColor: surface.default.default, color: iconTokens.default.b1 }),
          '&:focus-visible': { outline: '2px solid', outlineOffset: 0, ...mode(t, { outlineColor: border.primary.focus }) },
        })}
      >
        {children}
      </Box>
    </Tooltip>
  );
});
