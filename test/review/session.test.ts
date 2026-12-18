// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { ReviewSession } from '@/src/review/core/session';
import { memoryStore } from '@/src/review/core/store';

import { makeItem, PROJECT } from './fixtures';

import type { ItemDraft } from '@/src/review/core/session';
import type { ReviewStore } from '@/src/review/core/store';

/** What a reviewer saves: an item without the fields the session gives it. */
function draft(comment: string): ItemDraft {
  const item: Partial<ReturnType<typeof makeItem>> = makeItem({ comment });
  delete item.id;
  delete item.number;
  delete item.createdAt;
  delete item.updatedAt;
  return item as ItemDraft;
}

async function open(store: ReviewStore = memoryStore()): Promise<ReviewSession> {
  const session = new ReviewSession(PROJECT, async () => store);
  await session.load();
  return session;
}

describe('review session', () => {
  it('numbers items in order and never reuses a number', async () => {
    const session = await open();
    const one = await session.addItem(draft('one'));
    const two = await session.addItem(draft('two'));
    await session.removeItem(two.id);
    const three = await session.addItem(draft('three'));
    expect([one.number, three.number]).toEqual([1, 3]);
    expect(session.getSnapshot().items.map((i) => i.comment)).toEqual(['one', 'three']);
  });

  it('keeps the review across a reload, and keeps projects apart', async () => {
    const store = memoryStore();
    const first = await open(store);
    await first.updateMeta({ reviewer: { name: 'Priya Shah' } });
    await first.addItem(draft('kept'));

    const reloaded = await open(store);
    expect(reloaded.getSnapshot().items.map((i) => i.comment)).toEqual(['kept']);
    expect(reloaded.getSnapshot().meta).toMatchObject({ reviewer: { name: 'Priya Shah' }, nextNumber: 2 });

    const other = new ReviewSession({ ...PROJECT, id: 'other-demo' }, async () => store);
    await other.load();
    expect(other.getSnapshot().items).toEqual([]);
  });

  it('discards a screenshot when its item drops or replaces it', async () => {
    const store = memoryStore();
    const session = await open(store);
    const first = await session.saveShot(new Blob(['a']));
    const item = await session.addItem({ ...draft('x'), screenshot: { id: first, width: 10, height: 10, marks: [] } });
    const second = await session.saveShot(new Blob(['b']));
    await session.updateItem(item.id, { screenshot: { id: second, width: 10, height: 10, marks: [] } });
    expect(await store.getShot(first)).toBeNull();
    expect(await store.getShot(second)).not.toBeNull();
    await session.removeItem(item.id);
    expect(await store.getShot(second)).toBeNull();
  });

  it('warns about unexported changes until an export', async () => {
    const session = await open();
    expect(session.hasUnexportedChanges()).toBe(false);
    await session.addItem(draft('x'));
    expect(session.hasUnexportedChanges()).toBe(true);
    await new Promise((resolve) => setTimeout(resolve, 2));
    await session.markExported();
    expect(session.hasUnexportedChanges()).toBe(false);
  });

  it('clears everything but who the reviewer is', async () => {
    const session = await open();
    await session.updateMeta({ reviewer: { name: 'Priya Shah' }, title: 'Round 1' });
    await session.addItem(draft('x'));
    await session.clear();
    const { items, meta } = session.getSnapshot();
    expect(items).toEqual([]);
    expect(meta).toMatchObject({ reviewer: { name: 'Priya Shah' }, nextNumber: 1 });
    expect(meta.title).toBeUndefined();
  });

  it('tells subscribers about every change', async () => {
    const session = await open();
    let calls = 0;
    const stop = session.subscribe(() => {
      calls += 1;
    });
    await session.addItem(draft('x'));
    stop();
    await session.addItem(draft('y'));
    expect(calls).toBeGreaterThan(0);
    const seen = calls;
    await session.addItem(draft('z'));
    expect(calls).toBe(seen);
  });
});
