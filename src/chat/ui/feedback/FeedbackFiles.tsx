import { Box } from '@/src/components/Box';
import { Button } from '@/src/components/Button';
import { Stack } from '@/src/components/Stack';
import { Typography } from '@/src/components/Typography';
import { PaperclipIcon } from '@/src/icons/glyphs';
import { text } from '@/src/tokens';
import { useRef } from 'react';
import type { FileRejection } from '../../core/runtime/files';
import { useLabels } from '../../react/hooks';
import { mode, type AtomsTheme } from '../kit/tokens';
import { FileCard } from '../shell/FileCard';
import { rejectionMessage } from '../shell/fileInput';
import { FEEDBACK_MAX_FILES, type FeedbackFileEntry } from './form';
import type { FeedbackFilesField } from './types';

export interface FeedbackFilesProps {
  field: FeedbackFilesField;
  entries: readonly FeedbackFileEntry[];
  /** The files the last add refused. */
  rejected: readonly FileRejection[];
  disabled: boolean;
  onAdd: (files: File[]) => void;
  onRemove: (id: string) => void;
}

/**
 * The feedback dialog's files field: the attach button (or, with the picker off, where to drop or
 * paste), a line built from the rules, a card per file, and why the last files were refused.
 * Drop and paste are the dialog's, which takes them anywhere in its content.
 */
export function FeedbackFiles({ field, entries, rejected, disabled, onAdd, onRemove }: FeedbackFilesProps) {
  const labels = useLabels();
  const input = useRef<HTMLInputElement>(null);
  const maxFiles = field.maxFiles ?? FEEDBACK_MAX_FILES;
  const hint = labels.feedbackAttachHint({ accept: field.accept, maxFiles, maxSize: field.maxSize, maxTotalSize: field.maxTotalSize });
  const quiet = (t: AtomsTheme) => mode(t, { color: text.default.b3 });
  return (
    <Stack spacing={1}>
      {field.inputs?.picker !== false ? (
        <Box>
          <input
            ref={input}
            type="file"
            hidden
            multiple={maxFiles > 1}
            accept={field.accept}
            onChange={(e) => {
              const files = e.target.files ? [...e.target.files] : [];
              e.target.value = '';
              if (files.length) onAdd(files);
            }}
          />
          <Button
            variant="secondary"
            appearance="outline"
            startIcon={<PaperclipIcon />}
            disabled={disabled || entries.length >= maxFiles}
            onClick={() => input.current?.click()}
          >
            {field.label ?? labels.attach}
          </Button>
        </Box>
      ) : (
        <Typography variant="body2" sx={(t: AtomsTheme) => mode(t, { color: text.default.b1 })}>
          {field.label ?? labels.feedbackDropHere}
        </Typography>
      )}
      {hint ? (
        <Typography variant="body2" sx={quiet}>
          {hint}
        </Typography>
      ) : null}
      {entries.length ? (
        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
          {entries.map((e) => (
            <FileCard
              key={e.id}
              name={e.file.name}
              size={e.file.size}
              contentType={e.file.type}
              status={e.status}
              progress={e.progress}
              error={e.error}
              onRemove={disabled ? undefined : () => onRemove(e.id)}
            />
          ))}
        </Stack>
      ) : null}
      {rejected.length ? (
        <Box role="alert">
          {rejected.map((r, i) => (
            <Typography key={`${r.file.name}-${i}`} variant="body2" sx={(t: AtomsTheme) => mode(t, { color: text.error[3] })}>
              {rejectionMessage(r, labels)}
            </Typography>
          ))}
        </Box>
      ) : null}
    </Stack>
  );
}
