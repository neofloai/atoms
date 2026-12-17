/**
 * The PDF report's stylesheet, built from tokens.
 *
 * The report is a standalone HTML document — it opens in its own tab and
 * prints from there — so it cannot use the theme, and its CSS is written
 * out here with every value taken from `src/tokens`. Light values only: a
 * printed page is white.
 *
 * Print rules do the PDF's layout: A4, each page of the app starting a new
 * sheet, and an item never split across two.
 */
import { border, fontFamilies, fontWeights, radius, spacing, surface, text, typography } from '@/src/tokens';

import type { ReviewRole } from '../vocabulary';

const px = (n: number) => `${n}px`;
const { xxs, xs, sm, md, lg } = spacing.component;
const { h3, h4, h5, h6 } = typography.headings;
const { b0, b1, b2 } = typography.body;

/** Background and text colour of a role's tag. */
export function roleColors(role: ReviewRole): { bg: string; fg: string } {
  switch (role) {
    case 'secondary':
      return { bg: surface.default.default.light, fg: text.default.b1.light };
    case 'primary':
      return { bg: surface.primary.subtle.light, fg: text.primary[1].light };
    case 'warning':
      return { bg: surface.warning.default.light, fg: text.warning[0].light };
    default:
      return { bg: surface[role].default.light, fg: text[role][1].light };
  }
}

const ROLES: readonly ReviewRole[] = ['primary', 'purple', 'error', 'information', 'warning', 'success', 'secondary'];

const tagRules = ROLES.map((role) => {
  const { bg, fg } = roleColors(role);
  return `.tag-${role} { background: ${bg}; color: ${fg}; }`;
}).join('\n');

/** The report's whole stylesheet. */
export const REPORT_CSS = `
@page { size: A4; margin: 16mm 14mm; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body {
  margin: 0; background: ${surface.layers.page.light}; color: ${text.default.b1.light};
  font-family: ${fontFamilies.product.sans}; font-size: ${px(b0.size)}; line-height: ${px(b0.leading)};
}
main { max-width: 860px; margin: 0 auto; padding: ${px(md)} ${px(md)} ${px(lg)}; }
h1, h2, h3 { color: ${text.default.heading.light}; font-weight: ${fontWeights.medium}; margin: 0; }
h1 { font-size: ${px(h3.size)}; line-height: ${px(h3.leading)}; }
h2 { font-size: ${px(h4.size)}; line-height: ${px(h4.leading)}; letter-spacing: ${h4.letterSpacing}em; }
h3 { font-size: ${px(h6.size)}; line-height: ${px(h6.leading)}; letter-spacing: ${h6.letterSpacing}em; }
p { margin: 0; }
.muted { color: ${text.default.b2.light}; }
.mono { font-family: ${fontFamilies.product.mono}; font-size: ${px(b2.size)}; }
.toolbar {
  position: sticky; top: 0; z-index: 1; display: flex; gap: ${px(sm)}; align-items: center; justify-content: flex-end;
  padding: ${px(xs)} ${px(md)}; background: ${surface.layers.card1.light}; border-bottom: 1px solid ${border.default.default.light};
}
.toolbar button {
  font: inherit; font-weight: ${fontWeights.medium}; cursor: pointer; border: 0; border-radius: ${px(radius.sm)};
  padding: ${px(xs)} ${px(sm)}; background: ${surface.primary.default.light}; color: ${text.default['heading on-color'].light};
}
.cover { padding: ${px(lg)} 0 ${px(md)}; border-bottom: 1px solid ${border.default.default.light}; }
.eyebrow { font-size: ${px(b1.size)}; color: ${text.primary[2].light}; font-weight: ${fontWeights.medium}; margin-bottom: ${px(xs)}; }
.facts { display: grid; grid-template-columns: max-content 1fr; gap: ${px(xxs)} ${px(md)}; margin-top: ${px(md)}; }
.facts dt { color: ${text.default.b2.light}; }
.facts dd { margin: 0; }
.stats { display: flex; flex-wrap: wrap; gap: ${px(sm)}; margin-top: ${px(md)}; }
.stat { min-width: 110px; padding: ${px(sm)}; border-radius: ${px(radius.md)}; background: ${surface.layers.card1.light}; border: 1px solid ${border.default.default.light}; }
.stat strong { display: block; font-size: ${px(h5.size)}; line-height: ${px(h5.leading)}; color: ${text.default.heading.light}; font-weight: ${fontWeights.medium}; }
.summary { margin-top: ${px(md)}; padding: ${px(sm)} ${px(md)}; border-left: 3px solid ${surface.primary.default.light}; background: ${surface.layers.card1.light}; white-space: pre-wrap; }
section { margin-top: ${px(lg)}; }
section > h2 { margin-bottom: ${px(xxs)}; }
section > .muted { margin-bottom: ${px(md)}; }
table { width: 100%; border-collapse: collapse; margin-top: ${px(sm)}; font-size: ${px(b1.size)}; }
th { text-align: left; font-weight: ${fontWeights.medium}; color: ${text.default.b2.light}; }
th, td { padding: ${px(xs)} ${px(xs)}; border-bottom: 1px solid ${border.default.default.light}; vertical-align: top; }
.item { margin-top: ${px(md)}; padding: ${px(md)}; border-radius: ${px(radius.md)}; background: ${surface.layers.card1.light}; border: 1px solid ${border.default.default.light}; break-inside: avoid; }
.item-head { display: flex; align-items: center; gap: ${px(xs)}; margin-bottom: ${px(sm)}; }
.number {
  display: inline-flex; align-items: center; justify-content: center; min-width: 24px; height: 24px; border-radius: ${px(radius.full)};
  background: ${surface.primary.default.light}; color: ${text.default['heading on-color'].light}; font-size: ${px(b2.size)}; font-weight: ${fontWeights.semibold};
}
.tag { display: inline-block; padding: 0 ${px(xs)}; border-radius: ${px(radius.xs)}; font-size: ${px(b2.size)}; line-height: 20px; font-weight: ${fontWeights.medium}; }
${tagRules}
.comment { white-space: pre-wrap; color: ${text.default.heading.light}; }
.wording { display: grid; grid-template-columns: max-content 1fr; gap: ${px(xxs)} ${px(sm)}; margin-top: ${px(sm)}; }
.wording dt { color: ${text.default.b2.light}; }
.wording dd { margin: 0; }
.where { margin-top: ${px(sm)}; font-size: ${px(b1.size)}; color: ${text.default.b2.light}; }
.shot { display: block; width: 100%; margin-top: ${px(sm)}; border-radius: ${px(radius.sm)}; border: 1px solid ${border.default.default.light}; }
.keep li { margin-top: ${px(xs)}; }
@media print {
  body { background: ${surface.layers.card1.light}; }
  .toolbar { display: none; }
  main { padding: 0; max-width: none; }
  .page-section { break-before: page; }
  .item { background: none; }
}
`;
