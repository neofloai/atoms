import { NeofloThemeProvider } from '@/src/theme/ThemeProvider';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  AgenticChat,
  FeedbackDialog,
  type Attachment,
  type FeedbackDialogProps,
  type FeedbackForm,
  type UploadOptions,
} from '@/src/chat/index';
import { createMockAdapter } from '@/src/chat/mock';

const file = (name: string, size = 10, type = 'image/png') => new File([new Uint8Array(size)], name, { type });
const stored = (f: File): Attachment => ({ url: `https://files/${f.name}`, filename: f.name, content_type: f.type, size: f.size, meta: {} });

function renderDialog(form: FeedbackForm, props: Partial<FeedbackDialogProps> = {}) {
  const onSubmit = vi.fn<FeedbackDialogProps['onSubmit']>();
  const onClose = vi.fn();
  const view = (open: boolean) => (
    <NeofloThemeProvider defaultMode="light">
      <FeedbackDialog open={open} form={form} onSubmit={onSubmit} onClose={onClose} {...props} />
    </NeofloThemeProvider>
  );
  const utils = render(view(true));
  return { ...utils, onSubmit, onClose, dialog: screen.getByRole('dialog'), reopen: () => (utils.rerender(view(false)), utils.rerender(view(true))) };
}

const submit = (dialog: HTMLElement) => within(dialog).getByRole('button', { name: 'Submit' }) as HTMLButtonElement;
const fileInput = (dialog: HTMLElement) => dialog.querySelector('input[type="file"]') as HTMLInputElement;
const pick = (dialog: HTMLElement, files: File[]) => fireEvent.change(fileInput(dialog), { target: { files } });

/** An `upload` each call of which the test settles itself. */
function manualUpload() {
  const calls: { file: File; signal: AbortSignal; progress: (p: number) => void; resolve: (a: Attachment) => void; reject: (e: unknown) => void }[] = [];
  const upload = vi.fn(
    (f: File, { signal, onProgress }: UploadOptions) =>
      new Promise<Attachment>((resolve, reject) => calls.push({ file: f, signal, progress: onProgress, resolve, reject })),
  );
  return { upload, calls };
}

describe('<FeedbackDialog>', () => {
  it('asks each field type in order and sends the answers by id, trimmed, without the unanswered ones', async () => {
    const { dialog, onSubmit, onClose } = renderDialog({
      title: 'What went wrong?',
      fields: [
        { type: 'radio', id: 'issueType', label: 'Issue', options: [{ id: 'wrong', label: 'Wrong numbers' }, { id: 'slow', label: 'Too slow' }] },
        { type: 'checkboxes', id: 'where', label: 'Where', options: [{ id: 'table', label: 'Table' }, { id: 'text', label: 'Text' }, { id: 'chart', label: 'Chart' }] },
        { type: 'select', id: 'severity', label: 'Severity', options: [{ id: 'high', label: 'High' }] },
        { type: 'text', id: 'details', label: 'Details' },
        { type: 'text', id: 'email', label: 'Email', multiline: false },
      ],
    });
    expect(within(dialog).getByRole('heading', { name: 'What went wrong?' })).toBeTruthy();
    fireEvent.click(within(dialog).getByRole('radio', { name: 'Too slow' }));
    // Checked out of order; sent in the options' order.
    fireEvent.click(within(dialog).getByRole('checkbox', { name: 'Chart' }));
    fireEvent.click(within(dialog).getByRole('checkbox', { name: 'Table' }));
    fireEvent.mouseDown(within(dialog).getByRole('combobox', { name: /Severity/ }));
    fireEvent.click(await screen.findByRole('option', { name: 'High' }));
    fireEvent.change(within(dialog).getByRole('textbox', { name: 'Details' }), { target: { value: '  Totals are off  ' } });
    fireEvent.change(within(dialog).getByRole('textbox', { name: 'Email' }), { target: { value: '   ' } });
    fireEvent.click(submit(dialog));
    await waitFor(() => expect(onClose).toHaveBeenCalled());
    expect(onSubmit).toHaveBeenCalledWith({
      answers: { issueType: 'slow', where: ['table', 'chart'], severity: 'high', details: 'Totals are off' },
    });
  });

  it('keeps Submit disabled until every required field is answered', () => {
    const { dialog } = renderDialog({
      fields: [
        { type: 'radio', id: 'issueType', label: 'Issue', required: true, options: [{ id: 'wrong', label: 'Wrong numbers' }] },
        { type: 'checkboxes', id: 'where', label: 'Where', required: true, options: [{ id: 'table', label: 'Table' }] },
        { type: 'text', id: 'details', label: 'Details', required: true, maxLength: 20 },
      ],
    });
    expect(submit(dialog).disabled).toBe(true);
    fireEvent.click(within(dialog).getByRole('radio', { name: 'Wrong numbers' }));
    fireEvent.click(within(dialog).getByRole('checkbox', { name: 'Table' }));
    fireEvent.change(within(dialog).getByRole('textbox', { name: /Details/ }), { target: { value: '  ' } });
    expect(submit(dialog).disabled).toBe(true);
    fireEvent.change(within(dialog).getByRole('textbox', { name: /Details/ }), { target: { value: 'Off by 10' } });
    expect(submit(dialog).disabled).toBe(false);
    // The text field's counter and limit.
    // MUI repeats the label, counter included, in the outline's notch.
    expect(within(dialog).getAllByText('9/20').length).toBeGreaterThan(0);
    expect(within(dialog).getByRole('textbox', { name: /Details/ }).getAttribute('maxlength')).toBe('20');
  });

  it('stays open with its answers when onSubmit fails, and closes when a second try succeeds', async () => {
    const { dialog, onSubmit, onClose } = renderDialog({ fields: [{ type: 'text', id: 'details', label: 'Details' }] });
    onSubmit.mockRejectedValueOnce(new Error('offline'));
    fireEvent.change(within(dialog).getByRole('textbox', { name: 'Details' }), { target: { value: 'Totals are off' } });
    fireEvent.click(submit(dialog));
    expect(await within(dialog).findByText('Couldn’t send your feedback')).toBeTruthy();
    expect(onClose).not.toHaveBeenCalled();
    expect((within(dialog).getByRole('textbox', { name: 'Details' }) as HTMLTextAreaElement).value).toBe('Totals are off');
    fireEvent.click(submit(dialog));
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
    expect(onSubmit).toHaveBeenCalledTimes(2);
  });

  it('waits while onSubmit runs: Cancel, the fields and Escape do nothing', async () => {
    let finish = () => {};
    const { dialog, onSubmit, onClose } = renderDialog({ fields: [{ type: 'text', id: 'details', label: 'Details' }] });
    onSubmit.mockImplementationOnce(() => new Promise<void>((resolve) => (finish = resolve)));
    fireEvent.click(submit(dialog));
    await waitFor(() => expect((within(dialog).getByRole('button', { name: 'Cancel' }) as HTMLButtonElement).disabled).toBe(true));
    expect((within(dialog).getByRole('textbox', { name: 'Details' }) as HTMLTextAreaElement).disabled).toBe(true);
    fireEvent.keyDown(dialog, { key: 'Escape' });
    expect(onClose).not.toHaveBeenCalled();
    await act(async () => finish());
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('starts empty each time it opens', () => {
    const { reopen } = renderDialog({ fields: [{ type: 'text', id: 'details', label: 'Details' }] });
    fireEvent.change(screen.getByRole('textbox', { name: 'Details' }), { target: { value: 'first time' } });
    reopen();
    expect((screen.getByRole('textbox', { name: 'Details' }) as HTMLTextAreaElement).value).toBe('');
  });

  it('works outside a chat, with the default labels', () => {
    const { dialog } = renderDialog({ fields: [{ type: 'text', id: 'details', label: 'Details' }] });
    expect(within(dialog).getByRole('heading', { name: 'Give negative feedback' })).toBeTruthy();
    expect(within(dialog).getByText('Your feedback helps us improve our responses.')).toBeTruthy();
  });
});

describe('<FeedbackDialog> files', () => {
  const screenshots: FeedbackForm = {
    hint: '',
    fields: [{ type: 'files', id: 'shots', accept: 'image/png,image/jpeg', maxFiles: 2, maxSize: 1024 }],
  };

  it('takes picked files under its rules, refuses the rest in the labels’ words, and sends the files', async () => {
    const { dialog, onSubmit } = renderDialog(screenshots);
    expect(within(dialog).getByText('PNG or JPG · up to 2 files · 1 KB each')).toBeTruthy();
    expect(fileInput(dialog).accept).toBe('image/png,image/jpeg');
    expect(fileInput(dialog).multiple).toBe(true);
    pick(dialog, [file('a.png'), file('notes.pdf', 10, 'application/pdf'), file('huge.png', 5000)]);
    expect(within(dialog).getByRole('article', { name: 'a.png' })).toBeTruthy();
    expect(within(dialog).getByRole('alert').textContent).toBe("notes.pdf isn't a supported file type.huge.png is larger than 1 KB.");
    pick(dialog, [file('b.jpg', 10, 'image/jpeg'), file('c.png')]);
    expect(within(dialog).getByRole('alert').textContent).toBe('You can attach up to 2 files.');
    // Full: the picker is off until a file goes.
    expect((within(dialog).getByRole('button', { name: 'Attach files' }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(within(dialog).getByRole('button', { name: 'Remove b.jpg' }));
    expect((within(dialog).getByRole('button', { name: 'Attach files' }) as HTMLButtonElement).disabled).toBe(false);
    fireEvent.click(submit(dialog));
    await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    expect(onSubmit.mock.lastCall?.[0]).toEqual({ answers: {}, files: [expect.objectContaining({ name: 'a.png' })] });
  });

  it('takes dropped and pasted files, and each way in turns off', () => {
    const { dialog } = renderDialog({
      fields: [{ type: 'text', id: 'details', label: 'Details' }, { type: 'files', id: 'shots' }],
    });
    const details = within(dialog).getByRole('textbox', { name: 'Details' });
    fireEvent.dragOver(details, { dataTransfer: { types: ['Files'], files: [] } });
    expect(within(dialog).getByText('Drop files here to attach them')).toBeTruthy();
    fireEvent.drop(details, { dataTransfer: { types: ['Files'], files: [file('dropped.png')] } });
    fireEvent.paste(details, { clipboardData: { files: [file('pasted.png')] } });
    expect(within(dialog).getByRole('article', { name: 'dropped.png' })).toBeTruthy();
    expect(within(dialog).getByRole('article', { name: 'pasted.png' })).toBeTruthy();
    expect(within(dialog).queryByText('Drop files here to attach them')).toBeNull();
  });

  it('ignores a turned-off way in, and shows no field with all three off', () => {
    const { dialog } = renderDialog({
      fields: [{ type: 'text', id: 'details', label: 'Details' }, { type: 'files', id: 'shots', inputs: { picker: false, paste: false } }],
    });
    expect(within(dialog).queryByRole('button', { name: 'Attach files' })).toBeNull();
    // With the picker off, the field says where files go.
    expect(within(dialog).getByText('Drop files here to attach them')).toBeTruthy();
    fireEvent.paste(within(dialog).getByRole('textbox', { name: 'Details' }), { clipboardData: { files: [file('pasted.png')] } });
    expect(within(dialog).queryByRole('article')).toBeNull();
    fireEvent.drop(within(dialog).getByRole('textbox', { name: 'Details' }), { dataTransfer: { types: ['Files'], files: [file('dropped.png')] } });
    expect(within(dialog).getByRole('article', { name: 'dropped.png' })).toBeTruthy();
  });

  it('shows no files field when every way in is off', () => {
    const { dialog } = renderDialog({
      fields: [{ type: 'files', id: 'shots', required: true, inputs: { picker: false, drop: false, paste: false } }],
    });
    expect(within(dialog).queryByRole('button', { name: 'Attach files' })).toBeNull();
    expect(within(dialog).queryByText('Drop files here to attach them')).toBeNull();
    // A field that doesn't show can't hold Submit back.
    expect(submit(dialog).disabled).toBe(false);
  });

  it('needs a file when required', () => {
    const { dialog } = renderDialog({ fields: [{ type: 'files', id: 'shots', required: true }] });
    expect(submit(dialog).disabled).toBe(true);
    pick(dialog, [file('a.png')]);
    expect(submit(dialog).disabled).toBe(false);
  });

  it('uploads as files are added: progress, Submit held, × aborts, and the uploaded files go as attachments', async () => {
    const { upload, calls } = manualUpload();
    const discard = vi.fn();
    const { dialog, onSubmit } = renderDialog({ fields: [{ type: 'files', id: 'shots', upload, discard }] });
    pick(dialog, [file('a.png'), file('b.png')]);
    await waitFor(() => expect(calls).toHaveLength(2));
    expect(within(within(dialog).getByRole('article', { name: 'a.png' })).getByText('Uploading…')).toBeTruthy();
    expect(submit(dialog).disabled).toBe(true);
    act(() => calls[0]!.progress(0.5));
    fireEvent.click(within(dialog).getByRole('button', { name: 'Remove b.png' }));
    expect(calls[1]!.signal.aborted).toBe(true);
    await act(async () => calls[0]!.resolve(stored(calls[0]!.file)));
    expect(submit(dialog).disabled).toBe(false);
    fireEvent.click(submit(dialog));
    await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    expect(onSubmit.mock.lastCall?.[0]).toEqual({ answers: {}, attachments: [stored(calls[0]!.file)] });
    expect(discard).not.toHaveBeenCalled();
  });

  it('shows a failed upload on its card and holds Submit until it is removed', async () => {
    const { upload, calls } = manualUpload();
    const { dialog } = renderDialog({ fields: [{ type: 'files', id: 'shots', upload }] });
    pick(dialog, [file('a.png')]);
    await waitFor(() => expect(calls).toHaveLength(1));
    await act(async () => calls[0]!.reject(new Error('Storage is full')));
    expect(within(dialog).getByText('Storage is full')).toBeTruthy();
    expect(submit(dialog).disabled).toBe(true);
    fireEvent.click(within(dialog).getByRole('button', { name: 'Remove a.png' }));
    expect(submit(dialog).disabled).toBe(false);
  });

  it('discards an uploaded file on ×, and on Cancel aborts what is running and discards what uploaded', async () => {
    const { upload, calls } = manualUpload();
    const discard = vi.fn();
    const { dialog, onClose, rerender } = renderDialog({ fields: [{ type: 'files', id: 'shots', upload, discard }] });
    pick(dialog, [file('a.png'), file('b.png'), file('c.png')]);
    await waitFor(() => expect(calls).toHaveLength(3));
    await act(async () => {
      calls[0]!.resolve(stored(calls[0]!.file));
      calls[1]!.resolve(stored(calls[1]!.file));
    });
    fireEvent.click(within(dialog).getByRole('button', { name: 'Remove a.png' }));
    expect(discard).toHaveBeenCalledWith(stored(calls[0]!.file));
    fireEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }));
    expect(onClose).toHaveBeenCalled();
    // The parent closes it.
    rerender(
      <NeofloThemeProvider defaultMode="light">
        <FeedbackDialog open={false} form={{ fields: [{ type: 'files', id: 'shots', upload, discard }] }} onSubmit={vi.fn()} onClose={onClose} />
      </NeofloThemeProvider>,
    );
    expect(calls[2]!.signal.aborted).toBe(true);
    expect(discard).toHaveBeenCalledTimes(2);
    expect(discard).toHaveBeenLastCalledWith(stored(calls[1]!.file));
    // An upload that finishes after it was cancelled is discarded too.
    await act(async () => calls[2]!.resolve(stored(calls[2]!.file)));
    expect(discard).toHaveBeenLastCalledWith(stored(calls[2]!.file));
  });
});

/**
 * How long to wait for a whole mock answer to finish streaming, for the row under it. As in
 * agentic-chat.test.tsx.
 */
const WHOLE_ANSWER_MS = 10_000;

async function answerOnce(props: Partial<React.ComponentProps<typeof AgenticChat>>) {
  render(
    <NeofloThemeProvider defaultMode="light">
      <div style={{ height: 800 }}>
        <AgenticChat adapter={createMockAdapter({ latency: 0, speed: 0 })} persistence={false} refreshOnFocus={false} {...props} />
      </div>
    </NeofloThemeProvider>,
  );
  // The mock's formatting answer is text alone, so `speed: 0` streams it at once. Its default
  // answer thinks for a fixed 4s and runs a 0.8s tool whatever the speed, which on CI's runners
  // pushed these tests past the 15s timeout.
  fireEvent.change(await screen.findByRole('textbox', { name: 'Message' }), { target: { value: 'check the formatting' } });
  fireEvent.keyDown(screen.getByRole('textbox', { name: 'Message' }), { key: 'Enter' });
  await screen.findByRole('button', { name: 'Good response' }, { timeout: WHOLE_ANSWER_MS });
}

describe('turnActions.feedbackForms', () => {
  it('asks thumbs up its own form and sends thumbs down at once', async () => {
    const onFeedback = vi.fn();
    await answerOnce({
      turnActions: {
        onFeedback,
        feedbackForms: {
          bad: false,
          good: { fields: [{ type: 'checkboxes', id: 'liked', label: 'What was good?', options: [{ id: 'clear', label: 'Clear' }] }] },
        },
      },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Bad response' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(onFeedback).toHaveBeenLastCalledWith(expect.objectContaining({ rating: 'bad' }));
    expect(onFeedback.mock.lastCall?.[0]).not.toHaveProperty('answers');
    await waitFor(() => expect(screen.getByRole('button', { name: 'Bad response' }).getAttribute('aria-pressed')).toBe('true'));

    fireEvent.click(screen.getByRole('button', { name: 'Good response' }));
    const dialog = await screen.findByRole('dialog', { name: /Give positive feedback/ });
    fireEvent.click(within(dialog).getByRole('checkbox', { name: 'Clear' }));
    fireEvent.click(submit(dialog));
    await waitFor(() =>
      expect(onFeedback).toHaveBeenLastCalledWith(expect.objectContaining({ rating: 'good', answers: { liked: ['clear'] } })),
    );
    expect(await screen.findByText('Thanks for the feedback!')).toBeTruthy();
    await waitFor(() => expect(screen.getByRole('button', { name: 'Good response' }).getAttribute('aria-pressed')).toBe('true'));
  });

  it('keeps the dialog open without a toast or a remembered rating when onFeedback fails', async () => {
    const onFeedback = vi.fn().mockRejectedValueOnce(new Error('offline'));
    await answerOnce({
      turnActions: {
        onFeedback,
        feedbackForms: {
          bad: {
            fields: [
              { type: 'radio', id: 'issueType', label: 'What went wrong?', required: true, options: [{ id: 'wrong', label: 'Wrong numbers' }] },
              { type: 'text', id: 'details', label: 'Details' },
            ],
          },
        },
      },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Bad response' }));
    const dialog = await screen.findByRole('dialog', { name: /Give negative feedback/ });
    fireEvent.click(within(dialog).getByRole('radio', { name: 'Wrong numbers' }));
    fireEvent.click(submit(dialog));
    expect(await within(dialog).findByText('Couldn’t send your feedback')).toBeTruthy();
    // The dialog hides the page behind it from the accessibility tree.
    expect(screen.getByRole('button', { name: 'Bad response', hidden: true }).getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(submit(dialog));
    await waitFor(() =>
      expect(onFeedback).toHaveBeenLastCalledWith(
        expect.objectContaining({ rating: 'bad', answers: { issueType: 'wrong' }, issueType: 'wrong' }),
      ),
    );
    expect(await screen.findByText('Thanks for the feedback!')).toBeTruthy();
    await waitFor(() => expect(screen.getByRole('button', { name: 'Bad response' }).getAttribute('aria-pressed')).toBe('true'));
  });
});
