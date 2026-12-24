Thumbs up and thumbs down show under each answer once you pass `turnActions.onFeedback`. The chat standard has no feedback endpoint, so the feedback goes wherever `onFeedback` sends it. `feedbackForms` decides what each thumb asks before it sends: nothing, or a form in a dialog with the fields you list.

## What each thumb asks

```tsx
import { AgenticChat } from '@neofloai/atoms/chat';

<AgenticChat
  adapter={adapter}
  turnActions={{
    onFeedback: (f) => api.sendFeedback(f),
    feedbackForms: {
      good: false, // thumbs up sends at once
      bad: {
        fields: [
          {
            type: 'radio',
            id: 'issueType',
            label: 'What went wrong?',
            required: true,
            options: [
              { id: 'inaccurate', label: 'The answer is inaccurate' },
              { id: 'incomplete', label: 'The answer could have been better' },
              { id: 'other', label: 'Something else' },
            ],
          },
          { type: 'text', id: 'details', label: 'Tell us more (optional)', maxLength: 2000 },
        ],
      },
    },
  }}
/>
```

- **A form** opens a dialog with its fields, in the order you list them. `title`, `hint` (the line under the fields; `''` hides it) and `submitLabel` change its words.
- **`false`** sends at once, with no dialog.
- **Left out**, thumbs up sends at once and thumbs down asks for an issue type and details, both optional. The issue types come from `feedbackIssueTypes`; without any, it asks for details only. `feedbackIssueTypes` is not used once `feedbackForms.bad` is set.

The fields are plain objects, so they can come from your own backend and change without a frontend release.

## Fields

| `type` | Shows | Its answer |
| --- | --- | --- |
| `radio` | One choice, every option in view | The option's `id` |
| `select` | One choice, in a dropdown | The option's `id` |
| `checkboxes` | Any number of choices | The checked options' ids, in the options' order |
| `text` | A text area, or one line with `multiline: false`. `maxLength` adds a counter and stops input at the limit | The text, trimmed |
| `files` | Files picked, dropped or pasted, under your rules. See [Files](/chat/feedback#files) | `files` or `attachments` |

Every field has an `id`, unique in the form, which names its answer. `label` is the question over it, and `required: true` keeps Submit disabled until it has an answer: for `files`, at least one file.

## Files

A form takes one `files` field. It adds an attach button, takes files dropped anywhere on the dialog or pasted into it, and shows each one as a card with ×. The line under the button is built from the rules: "PNG or JPG · up to 3 files · 5 MB each".

```tsx
{
  type: 'files',
  id: 'screenshots',
  label: 'Attach screenshots', // the button's text; default "Attach files"
  accept: 'image/png,image/jpeg', // extensions and MIME types, wildcards allowed
  maxFiles: 3, // default 5
  maxSize: 5 * 1024 * 1024, // each file, in bytes
  maxTotalSize: 10 * 1024 * 1024, // all files together
  validate: (file, current) => (current.some((f) => f.name === file.name) ? `${file.name} is already attached.` : null),
  inputs: { picker: true, drop: true, paste: true }, // turn any of them off
  upload: (file, { signal, onProgress }) => storage.upload(file, { signal, onProgress }),
  discard: (attachment) => void storage.remove(attachment.url),
}
```

- **Without `upload`,** `onFeedback` gets the picked `File` objects as `files`, to send however your backend takes them.
- **With `upload`,** each file uploads as soon as it is added, with its progress on its card, and `onFeedback` gets the uploaded files as `attachments`. Submit waits for every upload. A failed one shows why on its card, and removing it lets Submit go again. The `Attachment` is the one the composer uses, so one `upload` can serve both.
- **`discard`** is called for a file that uploaded but won't be sent: removed with ×, or left behind when the dialog closes without sending. Use it to delete the stored copy. × on a file still uploading aborts it through `signal`.
- **Refused files** never join the list, and the dialog says why under the cards. The checks run in order, stopping at the first a file fails: `maxFiles`, `accept`, `maxSize`, `maxTotalSize`, then `validate`. `validate` runs once per file and sees the files accepted before it, even in the same drop. It is synchronous; a check that has to read the file belongs in `upload`, whose rejection shows on the file's card.

These checks are for the person's benefit. Your backend has to enforce the same rules.

## What `onFeedback` receives

```ts
interface TurnFeedback {
  rating: 'good' | 'bad';
  messageId: string;
  conversationId: string | null;
  runId?: string;
  answers?: Record<string, string | string[]>; // by field id; unanswered fields are absent
  files?: File[]; // a files field without upload
  attachments?: Attachment[]; // a files field with upload
  issueType?: string; // the answer to a field with id 'issueType'
  details?: string; // the answer to a field with id 'details'
}
```

The default form names its fields `issueType` and `details`, so a handler that reads those keys works with it, and with a form of yours that uses the same ids.

## Show the rating again

The chat remembers a rating on the device only. On another device, or in a new tab with the default `session` storage, the thumbs are empty even though your backend has the rating. `ratingOf` tells the chat what your backend saved, and it fills that thumb:

```tsx
<AgenticChat
  adapter={adapter}
  turnActions={{
    onFeedback: (f) => api.sendFeedback(f),
    // The product's own fields arrive on `message.ext`, under its key.
    ratingOf: (message) => {
      const saved = message.ext?.acme as { rating?: 'up' | 'down' } | undefined;
      if (!saved?.rating) return undefined;
      return saved.rating === 'up' ? 'good' : 'bad';
    },
  }}
/>
```

- **Where it comes from.** Return the rating with each message from `GET /v1/conversations/{id}`, in `ext` under your product's key. The chat passes `ext` through untouched, and `ratingOf` turns it into `good` or `bad`.
- **What wins.** A thumb pressed since the chat opened, then `ratingOf`, then what the device remembers. So a press shows at once, and a rating changed on another device shows the next time the chat opens.
- **`undefined`** means your backend has no rating for that answer, and leaves it to the device.
- **It runs while rendering**, once for each answer shown, so look the rating up rather than fetch it.

## How the dialog behaves

- **It waits for `onFeedback`.** Submit shows it is working, and the fields, Cancel and × are disabled. When the promise resolves, the dialog closes, the chat thanks the person, and the rating is remembered on the device.
- **A failure keeps everything.** The dialog stays open with its answers and files and says the feedback didn't go through, so the person can submit again.
- **Cancel, ×, Escape or the backdrop** close it without sending, except while it sends.
- **Every opening starts empty.**
- **A thumb with no form** is remembered at once, and the chat thanks the person when `onFeedback` resolves, or says it failed.

## The dialog on its own

`FeedbackDialog` is the same dialog, for thumbs you draw yourself, in `turnActions.extra` or on a screen of your own. It takes the same `FeedbackForm`:

```tsx
import { FeedbackDialog, type FeedbackForm } from '@neofloai/atoms/chat';

const form: FeedbackForm = { title: 'Report a problem', fields: [{ type: 'text', id: 'details', label: 'What happened?', required: true }] };

<FeedbackDialog
  open={open}
  form={form}
  onSubmit={(values) => api.sendFeedback({ invoiceId, ...values })} // { answers, files?, attachments? }
  onClose={() => setOpen(false)}
/>
```

`onSubmit` works as `onFeedback` does in the chat: resolve and the dialog calls `onClose`, reject and it stays open with its answers. It shows no toast of its own. Inside a chat it uses the chat's `labels`; outside one, the English defaults.

## Wording

Every string is a label, so `labels` can reword or translate it: `feedbackDialogTitle` and `feedbackGoodDialogTitle` (the titles when a form sets none), `feedbackIssueLabel` and `feedbackDetailsLabel` (the default form's fields), `feedbackHint`, `submit`, `cancel`, `attach` (the attach button), `feedbackDropHere`, `feedbackAttachHint` (the line under the attach button), `feedbackThanksTitle` and `feedbackThanksMessage`, `feedbackFailedTitle` and `feedbackFailedMessage`. Refused files use `filesTooMany`, `fileWrongType`, `fileTooLarge` and `filesTooLarge`, the same labels the composer uses.
