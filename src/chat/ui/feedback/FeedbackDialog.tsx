import { Alert } from '@/src/components/Alert';
import { Box } from '@/src/components/Box';
import { Button } from '@/src/components/Button';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@/src/components/Dialog';
import { Stack } from '@/src/components/Stack';
import { Typography } from '@/src/components/Typography';
import { ThumbsDownIcon } from '@/src/icons/glyphs';
import { border, radius, surface, text } from '@/src/tokens';
import { useCallback, useEffect, useRef, useState, type ClipboardEvent } from 'react';
import { toErrorInfo } from '../../core/runtime/error-info';
import { checkFiles, pickedFile, type FileRejection } from '../../core/runtime/files';
import { uid } from '../../core/runtime/utils';
import { useLabels } from '../../react/hooks';
import { mode, type AtomsTheme } from '../kit/tokens';
import { fileDropHandlers } from '../shell/fileInput';
import { FeedbackFieldView } from './FeedbackFields';
import { FeedbackFiles } from './FeedbackFiles';
import { canSubmit, feedbackValues, filesFieldOf, shownFields, FEEDBACK_MAX_FILES, type FeedbackFileEntry } from './form';
import type { FeedbackAnswer, FeedbackDialogProps } from './types';

/**
 * A feedback form in a dialog: the fields the app lists, in order, then Cancel and Submit. The
 * thumbs under each answer open it, and an app that draws its own thumbs can open it too. Every
 * opening starts empty; Submit waits for `onSubmit`, closing when it resolves and keeping the
 * answers when it fails.
 */
export function FeedbackDialog(props: FeedbackDialogProps) {
  // A fresh session per opening, so the answers and files of the last one are gone.
  const [session, setSession] = useState(0);
  const [wasOpen, setWasOpen] = useState(props.open);
  if (props.open !== wasOpen) {
    setWasOpen(props.open);
    if (props.open) setSession((n) => n + 1);
  }
  return <FeedbackSession key={session} {...props} />;
}

function FeedbackSession({ open, form, onSubmit, onClose, icon }: FeedbackDialogProps) {
  const labels = useLabels();
  const [answers, setAnswers] = useState<Record<string, FeedbackAnswer>>({});
  const [entries, setEntries] = useState<FeedbackFileEntry[]>([]);
  const [rejected, setRejected] = useState<FileRejection[]>([]);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fields = shownFields(form);
  const filesField = filesFieldOf(form);

  // The latest list and field for what runs outside render: uploads settling, and the cleanup.
  const live = useRef({ entries, filesField, sent: false, cleaned: false });
  live.current.entries = entries;
  live.current.filesField = filesField;
  const uploads = useRef(new Map<string, AbortController>());

  // Closed without sending: stop the uploads still running, and hand back the files that uploaded.
  const cleanUp = useCallback(() => {
    const l = live.current;
    if (l.sent || l.cleaned) return;
    l.cleaned = true;
    for (const controller of uploads.current.values()) controller.abort();
    uploads.current.clear();
    const discard = l.filesField?.discard;
    if (discard) for (const e of l.entries) if (e.attachment) discard(e.attachment);
  }, []);
  useEffect(() => {
    if (!open) cleanUp();
  }, [open, cleanUp]);
  useEffect(() => {
    // StrictMode unmounts and mounts again once; the second mount is still a live session.
    live.current.cleaned = false;
    return cleanUp;
  }, [cleanUp]);

  const update = (id: string, patch: Partial<FeedbackFileEntry>) =>
    setEntries((list) => list.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  const addFiles = (files: File[]) => {
    if (!filesField || sending) return;
    const current = live.current.entries.map((e) => pickedFile(e.file));
    const checked = checkFiles(files, { ...filesField, maxFiles: filesField.maxFiles ?? FEEDBACK_MAX_FILES }, current);
    setRejected(checked.rejected);
    if (!checked.accepted.length) return;
    const { upload, discard } = filesField;
    const added = checked.accepted.map(
      (file): FeedbackFileEntry => ({ id: uid('fb_'), file, status: upload ? 'uploading' : 'ready', progress: 0 }),
    );
    live.current.entries = [...live.current.entries, ...added];
    setEntries((list) => [...list, ...added]);
    if (!upload) return;
    for (const entry of added) {
      const controller = new AbortController();
      uploads.current.set(entry.id, controller);
      Promise.resolve()
        .then(() =>
          upload(entry.file, {
            signal: controller.signal,
            onProgress: (p) => {
              if (!controller.signal.aborted) update(entry.id, { progress: Math.max(0, Math.min(1, Number(p) || 0)) });
            },
          }),
        )
        .then((attachment) => {
          // An upload that finished after it was cancelled still stored a copy.
          if (controller.signal.aborted) discard?.(attachment);
          else update(entry.id, { status: 'ready', progress: 1, attachment });
        })
        .catch((error) => {
          if (!controller.signal.aborted) update(entry.id, { status: 'error', error: toErrorInfo(error).message });
        })
        .finally(() => uploads.current.delete(entry.id));
    }
  };

  const removeFile = (id: string) => {
    const entry = live.current.entries.find((e) => e.id === id);
    uploads.current.get(id)?.abort();
    uploads.current.delete(id);
    if (entry?.attachment) filesField?.discard?.(entry.attachment);
    live.current.entries = live.current.entries.filter((e) => e.id !== id);
    setEntries((list) => list.filter((e) => e.id !== id));
  };

  const close = () => {
    if (!sending) onClose();
  };

  const ready = canSubmit(form, answers, entries);
  const submit = async () => {
    if (!ready || sending) return;
    setSending(true);
    setFailed(false);
    // While it sends, and once it has, the files belong to the feedback: nothing discards them.
    live.current.sent = true;
    try {
      await onSubmit(feedbackValues(form, answers, entries));
    } catch {
      live.current.sent = false;
      setSending(false);
      setFailed(true);
      return;
    }
    onClose();
  };

  const takes = (input: 'drop' | 'paste') => Boolean(filesField) && filesField?.inputs?.[input] !== false && !sending;
  const onPaste = (e: ClipboardEvent) => {
    if (!takes('paste')) return;
    const files = [...e.clipboardData.files];
    if (!files.length) return;
    e.preventDefault();
    addFiles(files);
  };

  return (
    <Dialog open={open} onClose={close} maxWidth="xs" fullWidth>
      <DialogTitle icon={icon ?? <ThumbsDownIcon />} onClose={close} slotProps={{ closeButton: { disabled: sending } }}>
        {form.title ?? labels.feedbackDialogTitle}
      </DialogTitle>
      <DialogContent>
        <Box
          {...fileDropHandlers({ enabled: takes('drop'), onFiles: addFiles, onDragChange: setDragging })}
          onPaste={onPaste}
          sx={{ position: 'relative' }}
        >
          <Stack spacing={2}>
            {fields.map((field) =>
              field.type === 'files' ? (
                <FeedbackFiles
                  key={field.id}
                  field={field}
                  entries={entries}
                  rejected={rejected}
                  disabled={sending}
                  onAdd={addFiles}
                  onRemove={removeFile}
                />
              ) : (
                <FeedbackFieldView
                  key={field.id}
                  field={field}
                  value={answers[field.id]}
                  onChange={(value) => setAnswers((a) => ({ ...a, [field.id]: value }))}
                  disabled={sending}
                />
              ),
            )}
            {failed ? (
              <Alert severity="error" title={labels.feedbackFailedTitle}>
                {labels.feedbackFailedMessage}
              </Alert>
            ) : null}
            {(form.hint ?? labels.feedbackHint) ? (
              <Typography variant="body2" sx={(t: AtomsTheme) => mode(t, { color: text.default.b3 })}>
                {form.hint ?? labels.feedbackHint}
              </Typography>
            ) : null}
          </Stack>
          {dragging ? <DropOverlay label={labels.feedbackDropHere} /> : null}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button variant="secondary" appearance="outline" onClick={close} disabled={sending}>
          {labels.cancel}
        </Button>
        <Button onClick={() => void submit()} disabled={!ready} loading={sending}>
          {form.submitLabel ?? labels.submit}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

/** Over the dialog's content while files are dragged onto it. */
function DropOverlay({ label }: { label: string }) {
  return (
    <Box
      aria-hidden
      sx={(t: AtomsTheme) => ({
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: `${radius.sm}px`,
        border: '2px dashed',
        pointerEvents: 'none',
        ...mode(t, { borderColor: border.primary.focus, backgroundColor: surface.layers.card1, color: text.default.b1 }),
      })}
    >
      <Typography variant="body2">{label}</Typography>
    </Box>
  );
}
