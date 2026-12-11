import { describe, expect, it, vi } from 'vitest';
import { checkFiles, matchesAccept, pickedFile, type PickedFile } from '@/src/chat/core';

const file = (name: string, size = 10, type = 'application/pdf') => new File([new Uint8Array(size)], name, { type });

describe('matchesAccept', () => {
  it('matches extensions, exact MIME types and wildcards, case-insensitively', () => {
    expect(matchesAccept(file('Report.PDF'), '.pdf')).toBe(true);
    expect(matchesAccept(file('a.png', 1, 'image/png'), 'image/png')).toBe(true);
    expect(matchesAccept(file('a.png', 1, 'image/png'), 'image/*')).toBe(true);
    expect(matchesAccept(file('a.png', 1, 'image/png'), '.pdf, application/pdf')).toBe(false);
    expect(matchesAccept(file('a.png'), '')).toBe(true);
  });

  it('matches a file with no MIME type by its extension only', () => {
    expect(matchesAccept(file('notes.md', 1, ''), '.md')).toBe(true);
    expect(matchesAccept(file('notes.md', 1, ''), 'text/*')).toBe(false);
  });
});

describe('checkFiles', () => {
  it('accepts everything without rules', () => {
    const files = [file('a.pdf'), file('b.exe', 1, 'application/x-msdownload')];
    expect(checkFiles(files, {})).toEqual({ accepted: files, rejected: [] });
  });

  it('counts the files already in the list against maxFiles and maxTotalSize', () => {
    const current: PickedFile[] = [{ name: 'old.pdf', size: 60, contentType: 'application/pdf' }];
    const { accepted, rejected } = checkFiles([file('a.pdf', 30), file('b.pdf', 30), file('c.pdf', 1)], { maxFiles: 3, maxTotalSize: 100 }, current);
    expect(accepted.map((f) => f.name)).toEqual(['a.pdf', 'c.pdf']);
    expect(rejected).toEqual([
      { file: expect.objectContaining({ name: 'b.pdf' }), code: 'total_too_large', limit: 100, reason: 'Files can add up to 100 B in total.' },
    ]);
    const full = checkFiles([file('d.pdf')], { maxFiles: 1 }, current);
    expect(full.rejected[0]).toMatchObject({ code: 'too_many', limit: 1, reason: 'You can attach up to 1 file.' });
  });

  it('checks in order, stopping at the first failure: count, type, size, total, then validate', () => {
    const validate = vi.fn(() => 'never reached');
    const rules = { maxFiles: 1, accept: '.pdf', maxSize: 5, maxTotalSize: 8, validate };
    // Too many and the wrong type and too large: the count is checked first.
    expect(checkFiles([file('a.exe', 50)], rules, [pickedFile(file('x.pdf'))]).rejected[0]!.code).toBe('too_many');
    // The wrong type and too large: the type.
    expect(checkFiles([file('a.exe', 50)], rules).rejected[0]).toMatchObject({ code: 'wrong_type', reason: "a.exe isn't a supported file type." });
    expect(checkFiles([file('a.exe', 50)], rules).rejected[0]).not.toHaveProperty('limit');
    // Too large for one file and for the total: the single-file size.
    expect(checkFiles([file('a.pdf', 50)], rules).rejected[0]).toMatchObject({ code: 'too_large', limit: 5, reason: 'a.pdf is larger than 5 B.' });
    expect(validate).not.toHaveBeenCalled();
  });

  it("runs validate last, once per file, seeing the files accepted earlier in the same call", () => {
    const seen: string[][] = [];
    const validate = (f: File, current: readonly PickedFile[]) => {
      seen.push(current.map((c) => c.name));
      return current.some((c) => c.name === f.name) ? `${f.name} is already attached.` : null;
    };
    const { accepted, rejected } = checkFiles([file('a.pdf'), file('a.pdf'), file('b.pdf')], { validate }, [pickedFile(file('z.pdf'))]);
    expect(accepted.map((f) => f.name)).toEqual(['a.pdf', 'b.pdf']);
    expect(rejected).toEqual([{ file: expect.objectContaining({ name: 'a.pdf' }), code: 'invalid', reason: 'a.pdf is already attached.' }]);
    expect(seen).toEqual([['z.pdf'], ['z.pdf', 'a.pdf'], ['z.pdf', 'a.pdf']]);
  });

  it("doesn't count a refused file toward the limits", () => {
    const { accepted } = checkFiles([file('big.pdf', 500), file('a.pdf', 10), file('b.pdf', 10)], { maxFiles: 2, maxSize: 100 });
    expect(accepted.map((f) => f.name)).toEqual(['a.pdf', 'b.pdf']);
  });
});
