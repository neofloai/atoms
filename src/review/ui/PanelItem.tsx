'use client';

import * as React from 'react';

import { Box } from '@/src/components/Box';
import { IconButton } from '@/src/components/IconButton';
import { Menu } from '@/src/components/Menu';
import { MenuItem } from '@/src/components/MenuItem';
import { Stack } from '@/src/components/Stack';
import { Tag } from '@/src/components/Tag';
import { Typography } from '@/src/components/Typography';
import { CopyIcon, DotsThreeVerticalIcon, PencilSimpleIcon, TrashIcon } from '@/src/icons/glyphs';
import { fontWeights, radius } from '@/src/tokens';

import { isRanked, priorityLabel, priorityRole, typeLabel, typeRole } from '../core/vocabulary';

import type { ReviewItem } from '../core/schema';
import type { ReviewSession } from '../core/session';

interface PanelItemProps {
  item: ReviewItem;
  session: ReviewSession;
  isMissing: boolean;
  onHover: (id: string | null) => void;
  onGo: (item: ReviewItem) => void;
  onEdit: (item: ReviewItem) => void;
  onCopy: (item: ReviewItem) => void;
  onDelete: (item: ReviewItem) => void;
}

/** A screenshot's object URL, once the store has read it. */
function useShotUrl(session: ReviewSession, id: string | undefined): string | null {
  const [loaded, setLoaded] = React.useState<{ id: string; url: string | null } | null>(null);
  React.useEffect(() => {
    if (!id) return undefined;
    let isCurrent = true;
    void session.shotUrl(id).then((url) => {
      if (isCurrent) setLoaded({ id, url });
    });
    return () => {
      isCurrent = false;
    };
  }, [session, id]);
  return id && loaded?.id === id ? loaded.url : null;
}

/** One item in the panel: its number, type, priority and words, and a menu. Clicking it shows it on the page. */
export function PanelItem({ item, session, isMissing, onHover, onGo, onEdit, onCopy, onDelete }: PanelItemProps) {
  const [menuAnchor, setMenuAnchor] = React.useState<HTMLElement | null>(null);
  const thumbnail = useShotUrl(session, item.screenshot?.id);
  const words = item.comment.trim() || (item.wording ? `"${item.wording.current}" to "${item.wording.suggested}"` : '(no comment)');
  const closeMenu = () => setMenuAnchor(null);

  return (
    <Box
      role="button"
      tabIndex={0}
      onClick={() => onGo(item)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') onGo(item);
      }}
      onMouseEnter={() => onHover(item.id)}
      onMouseLeave={() => onHover(null)}
      sx={{
        display: 'flex',
        gap: 1.5,
        p: 1.5,
        borderRadius: `${radius.md}px`,
        cursor: 'pointer',
        '&:hover, &:focus-visible': { bgcolor: 'action.hover', outline: 'none' },
      }}
    >
      <Box
        sx={{
          flex: 'none',
          width: 22,
          height: 22,
          borderRadius: '50%',
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          typography: 'caption',
          fontWeight: fontWeights.semibold,
          display: 'grid',
          placeItems: 'center',
        }}
      >
        {item.number}
      </Box>
      <Stack spacing={0.75} sx={{ flex: 1, minWidth: 0 }}>
        <Stack direction="row" spacing={0.5} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Tag size="sm" variant={typeRole(item.type)} label={typeLabel(item.type)} />
          {isRanked(item.type) && item.priority && <Tag size="sm" variant={priorityRole(item.priority)} appearance="outline" label={priorityLabel(item.priority)} />}
        </Stack>
        <Typography variant="body2" sx={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', wordBreak: 'break-word' }}>
          {words}
        </Typography>
        {isMissing && (
          <Typography variant="caption" color="text.secondary">
            Not on the page now. The screenshot shows where it was.
          </Typography>
        )}
      </Stack>
      {thumbnail && (
        <Box
          component="img"
          src={thumbnail}
          alt=""
          sx={{ flex: 'none', width: 64, height: 44, objectFit: 'cover', objectPosition: 'top left', borderRadius: `${radius.xs}px`, border: 1, borderColor: 'divider' }}
        />
      )}
      <Box onClick={(event) => event.stopPropagation()} sx={{ flex: 'none' }}>
        <IconButton variant="secondary" appearance="text" size="sm" aria-label={`Actions for item ${item.number}`} onClick={(event) => setMenuAnchor(event.currentTarget)}>
          <DotsThreeVerticalIcon size={16} />
        </IconButton>
        <Menu anchorEl={menuAnchor} open={!!menuAnchor} onClose={closeMenu}>
          <MenuItem onClick={() => { closeMenu(); onEdit(item); }}>
            <PencilSimpleIcon size={16} />
            Edit
          </MenuItem>
          <MenuItem onClick={() => { closeMenu(); onCopy(item); }}>
            <CopyIcon size={16} />
            Copy for Claude
          </MenuItem>
          <MenuItem variant="error" onClick={() => { closeMenu(); onDelete(item); }}>
            <TrashIcon size={16} />
            Delete
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
}

PanelItem.displayName = 'PanelItem';
