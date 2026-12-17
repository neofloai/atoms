/**
 * The review in progress: its items and meta in memory, written through
 * to the store on every change.
 *
 * Framework-free, with `subscribe` / `getSnapshot` in the shape
 * `useSyncExternalStore` takes, so the UI reads it without a provider and
 * tests drive it without React. Every change replaces the snapshot object,
 * so React sees it changed.
 */
import { newId } from './schema';

import type { ReviewStore } from './store';
import type { ReviewItem, ReviewMeta, ReviewProject } from './schema';

/** What the UI renders from. */
export interface SessionState {
  isLoaded: boolean;
  /** False when the browser refused IndexedDB and the review lasts only for this visit. */
  isPersistent: boolean;
  items: readonly ReviewItem[];
  meta: ReviewMeta;
}

/** A new item, before the session numbers and dates it. */
export type ItemDraft = Omit<ReviewItem, 'id' | 'number' | 'createdAt' | 'updatedAt'>;

/** What may change on an existing item. */
export type ItemPatch = Partial<Omit<ReviewItem, 'id' | 'number' | 'createdAt'>>;

const freshMeta = (): ReviewMeta => ({ startedAt: new Date().toISOString(), nextNumber: 1 });

/** One project's review, in this browser. */
export class ReviewSession {
  private state: SessionState = { isLoaded: false, isPersistent: true, items: [], meta: freshMeta() };
  private readonly listeners = new Set<() => void>();
  private readonly urls = new Map<string, string>();
  private store: ReviewStore | null = null;

  constructor(
    readonly project: ReviewProject,
    private readonly openStore: () => Promise<ReviewStore>,
  ) {}

  /** Opens the store and reads what this browser already has for the project. */
  async load(): Promise<void> {
    this.store = await this.openStore();
    const stored = await this.store.load(this.project.id);
    this.set({ isLoaded: true, isPersistent: this.store.isPersistent, items: stored.items, meta: stored.meta ?? freshMeta() });
  }

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  readonly getSnapshot = (): SessionState => this.state;

  private set(patch: Partial<SessionState>) {
    this.state = { ...this.state, ...patch };
    for (const listener of this.listeners) listener();
  }

  private get db(): ReviewStore {
    if (!this.store) throw new Error('The review is not loaded yet.');
    return this.store;
  }

  private async writeMeta(meta: ReviewMeta): Promise<void> {
    this.set({ meta });
    await this.db.saveMeta(this.project.id, meta);
  }

  /** Changes the reviewer, title or summary. */
  async updateMeta(patch: Partial<Pick<ReviewMeta, 'reviewer' | 'title' | 'summary'>>): Promise<void> {
    await this.writeMeta({ ...this.state.meta, ...patch });
  }

  private async touched(): Promise<void> {
    await this.writeMeta({ ...this.state.meta, changedAt: new Date().toISOString() });
  }

  /** Stores a screenshot and returns its id. */
  async saveShot(image: Blob): Promise<string> {
    const id = newId();
    await this.db.saveShot(this.project.id, id, image);
    return id;
  }

  /** Forgets a screenshot nobody will use (a cancelled draft, a replaced picture). */
  async discardShot(id: string): Promise<void> {
    const url = this.urls.get(id);
    if (url) URL.revokeObjectURL(url);
    this.urls.delete(id);
    await this.db.deleteShot(id);
  }

  /** A screenshot's image. */
  async shot(id: string): Promise<Blob | null> {
    return this.db.getShot(id);
  }

  /** An object URL for a screenshot, made once and reused. */
  async shotUrl(id: string): Promise<string | null> {
    const known = this.urls.get(id);
    if (known) return known;
    const image = await this.db.getShot(id);
    if (!image) return null;
    const url = URL.createObjectURL(image);
    this.urls.set(id, url);
    return url;
  }

  /** Saves a new item under the next number. */
  async addItem(draft: ItemDraft): Promise<ReviewItem> {
    const now = new Date().toISOString();
    const item: ReviewItem = { ...draft, id: newId(), number: this.state.meta.nextNumber, createdAt: now, updatedAt: now };
    this.set({ items: [...this.state.items, item] });
    await this.db.saveItem(this.project.id, item);
    await this.writeMeta({ ...this.state.meta, nextNumber: item.number + 1, changedAt: now });
    return item;
  }

  /** Changes an item. A screenshot it no longer uses is discarded. */
  async updateItem(id: string, patch: ItemPatch): Promise<void> {
    const before = this.state.items.find((item) => item.id === id);
    if (!before) return;
    const item: ReviewItem = { ...before, ...patch, updatedAt: new Date().toISOString() };
    this.set({ items: this.state.items.map((entry) => (entry.id === id ? item : entry)) });
    await this.db.saveItem(this.project.id, item);
    if (before.screenshot && before.screenshot.id !== item.screenshot?.id) await this.discardShot(before.screenshot.id);
    await this.touched();
  }

  /** Deletes an item and its screenshot. Numbers are not reused, so the numbers in a sent report stay true. */
  async removeItem(id: string): Promise<void> {
    const item = this.state.items.find((entry) => entry.id === id);
    if (!item) return;
    this.set({ items: this.state.items.filter((entry) => entry.id !== id) });
    await this.db.deleteItem(id);
    if (item.screenshot) await this.discardShot(item.screenshot.id);
    await this.touched();
  }

  /** Whether there are changes the reviewer has not exported. */
  hasUnexportedChanges(): boolean {
    const { changedAt, exportedAt } = this.state.meta;
    return this.state.items.length > 0 && !!changedAt && (!exportedAt || changedAt > exportedAt);
  }

  /** Records an export, so closing the tab stops warning. */
  async markExported(): Promise<void> {
    await this.writeMeta({ ...this.state.meta, exportedAt: new Date().toISOString() });
  }

  /** Deletes the whole review: items, screenshots, reviewer and title. */
  async clear(): Promise<void> {
    for (const url of this.urls.values()) URL.revokeObjectURL(url);
    this.urls.clear();
    await this.db.clear(this.project.id);
    this.set({ items: [], meta: { ...freshMeta(), reviewer: this.state.meta.reviewer } });
    await this.db.saveMeta(this.project.id, this.state.meta);
  }
}
