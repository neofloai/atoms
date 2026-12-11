/**
 * Which files a list takes: the composer's attachments, or a files field in the feedback dialog.
 * Pure and free of React, so a composer or dialog of an app's own can run the same checks.
 */

/** A file already in the list: a composer attachment, or a file in the feedback dialog. */
export interface PickedFile {
  name: string;
  size: number;
  contentType: string;
}

/** Which files are allowed. */
export interface FileRules {
  /** Extensions and MIME types, comma-separated, wildcards allowed: `.pdf,.xlsx,image/*`. */
  accept?: string;
  /** The largest single file, in bytes. */
  maxSize?: number;
  /** The largest total of all files together, in bytes. */
  maxTotalSize?: number;
  /** The most files at once. */
  maxFiles?: number;
  /**
   * Your own check, run after the built-in ones. Return the reason the file is refused, in the
   * words the person should see, or `null` to accept it. It runs once per file, in order, so
   * `current` includes files accepted earlier in the same drop.
   */
  validate?: (file: File, current: readonly PickedFile[]) => string | null;
}

/**
 * Why a file was refused. `disabled` comes only from the composer, when the chat takes no
 * attachments; `checkFiles` returns the others.
 */
export type FileRejectionCode = 'disabled' | 'too_many' | 'wrong_type' | 'too_large' | 'total_too_large' | 'invalid';

/** A file a list refused, and why. */
export interface FileRejection {
  file: File;
  code: FileRejectionCode;
  /** The limit it broke: a count for `too_many`, bytes for `too_large` and `total_too_large`. */
  limit?: number;
  /** In English, or `validate`'s own words. The styled chat shows the label for `code` instead. */
  reason: string;
}

/** What `checkFiles` returns. */
export interface FileCheckResult {
  accepted: File[];
  rejected: FileRejection[];
}

/** Whether a file matches an `accept` list of extensions and MIME types. An empty list matches all. */
export function matchesAccept(file: Pick<File, 'name' | 'type'>, accept: string): boolean {
  const tokens = accept
    .split(',')
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
  if (!tokens.length) return true;
  const name = file.name.toLowerCase();
  const type = (file.type || '').toLowerCase();
  return tokens.some((t) => {
    if (t.startsWith('.')) return name.endsWith(t);
    if (t.endsWith('/*')) return type.startsWith(t.slice(0, -1));
    return type === t;
  });
}

/** "512 B", "1.5 KB", "20 MB". */
export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB'];
  let v = bytes / 1024;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v >= 10 ? Math.round(v) : Math.round(v * 10) / 10} ${units[i]}`;
}

/** What a file is in a list, for `current`. */
export function pickedFile(file: Pick<File, 'name' | 'size' | 'type'>): PickedFile {
  return { name: file.name, size: file.size, contentType: file.type || 'application/octet-stream' };
}

const positive = (n: number | undefined): n is number => typeof n === 'number' && Number.isFinite(n) && n > 0;

/**
 * Checks files against the rules, in order: `maxFiles`, `accept`, `maxSize`, `maxTotalSize`,
 * then `validate`, stopping at the first a file fails. A refused file doesn't count toward the
 * limits, so the others in the same call can still fit. `current` is what the list already holds.
 */
export function checkFiles(files: Iterable<File>, rules: FileRules, current: readonly PickedFile[] = []): FileCheckResult {
  return checkFilesWithin(files, rules, current);
}

/**
 * `checkFiles`, plus a second `accept` list the file must also match: the backend's own types,
 * which the composer applies on top of the app's.
 */
export function checkFilesWithin(
  files: Iterable<File>,
  rules: FileRules,
  current: readonly PickedFile[] = [],
  alsoAccept?: string,
): FileCheckResult {
  const result: FileCheckResult = { accepted: [], rejected: [] };
  const list = [...current];
  let total = list.reduce((sum, f) => sum + (f.size || 0), 0);
  const { maxFiles, maxSize, maxTotalSize, accept, validate } = rules;
  for (const file of files) {
    const reject = (code: FileRejection['code'], reason: string, limit?: number) =>
      result.rejected.push({ file, code, reason, ...(limit === undefined ? {} : { limit }) });
    if (typeof maxFiles === 'number' && list.length >= maxFiles) {
      reject('too_many', `You can attach up to ${maxFiles} ${maxFiles === 1 ? 'file' : 'files'}.`, maxFiles);
      continue;
    }
    if ((accept && !matchesAccept(file, accept)) || (alsoAccept && !matchesAccept(file, alsoAccept))) {
      reject('wrong_type', `${file.name} isn't a supported file type.`);
      continue;
    }
    if (positive(maxSize) && file.size > maxSize) {
      reject('too_large', `${file.name} is larger than ${formatBytes(maxSize)}.`, maxSize);
      continue;
    }
    if (positive(maxTotalSize) && total + file.size > maxTotalSize) {
      reject('total_too_large', `Files can add up to ${formatBytes(maxTotalSize)} in total.`, maxTotalSize);
      continue;
    }
    const refusal = validate?.(file, list);
    if (refusal) {
      reject('invalid', refusal);
      continue;
    }
    result.accepted.push(file);
    list.push(pickedFile(file));
    total += file.size;
  }
  return result;
}
