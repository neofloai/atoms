import { modePair, paired } from './chunk-GMMLRHIJ.mjs';
import { surface, spacing, elevation, radius, border } from './chunk-DMWQFVEP.mjs';
import { Menu as Menu$1, menuClasses, listSubheaderClasses, dividerClasses } from '@mui/material';
import { styled } from '@mui/material/styles';

var PANEL_FILL = modePair(surface.layers.page, surface.layers.card2);
var Menu = styled(Menu$1)(({ theme }) => ({
  [`& .${menuClasses.paper}`]: {
    borderRadius: radius.sm,
    padding: spacing.component.xxs,
    borderWidth: 1,
    borderStyle: "solid",
    boxShadow: elevation.medium,
    // MUI tints elevated `Paper` in dark mode with an overlay
    // gradient keyed off the elevation. Our surface token already
    // carries its own dark value, so the overlay would double-tint it.
    backgroundImage: "none",
    ...paired(theme, {
      backgroundColor: PANEL_FILL,
      borderColor: border.layers.card2
    })
  },
  // The inset lives on the panel, so MUI's `8px 0` on the list goes.
  // The 4px between rows is a flex gap rather than a margin on each
  // item, so it cannot double up against a divider's own margin.
  [`& .${menuClasses.list}`]: {
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: spacing.component.xxs
  },
  // A standalone `Divider` between groups is MUI's own component, so it
  // paints from `palette.divider`. In dark mode that token is *darker*
  // than the panel it sits on (`grey/1000` on `grey/950`), so the rule
  // reads as a smudge rather than a line. The panel's own border token
  // is the right hairline here, and it makes a standalone `Divider`
  // agree with `<MenuItem divider />`, which is styled to match.
  //
  // MUI gives a divider after an item 8px above and below; with the
  // list's 4px gap on either side that would be 12. 4 + 4 is the 8 the
  // flyout draws.
  [`& .${menuClasses.list} .${dividerClasses.root}`]: {
    marginBlock: spacing.component.xxs,
    ...paired(theme, { borderColor: border.layers.card2 })
  },
  // The section label — "Workspaces" over the switcher's rows. Its type
  // is `ListSubheader`'s own; what changes inside a panel is where it
  // sits. 12px from the panel's edge (4 of inset + 8 here) lines it up
  // with the item labels' 8px gutter, where a list's rows sit 16 in, and
  // the 8px under it plus the list gap is the sheet's 12 between the
  // label and the first row.
  //
  // Through the list's class as well as the label's, so this outranks
  // the component's own `gutters` padding rather than tying with it.
  // Filled with the panel, so a long list scrolls *under* a sticky label
  // rather than through it.
  [`& .${menuClasses.list} .${listSubheaderClasses.root}`]: {
    padding: `${spacing.component.xxs}px ${spacing.component.xs}px ${spacing.component.xs}px`,
    ...paired(theme, { backgroundColor: PANEL_FILL })
  }
}));
Menu.displayName = "Menu";

export { Menu };
//# sourceMappingURL=chunk-V23UCWVX.mjs.map
//# sourceMappingURL=chunk-V23UCWVX.mjs.map