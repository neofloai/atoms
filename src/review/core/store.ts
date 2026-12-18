/**
 * Where a review is kept: IndexedDB in the reviewer's own browser.
 *
 * Nothing leaves the browser until the reviewer exports. IndexedDB rather
 * than `localStorage` because screenshots are images, megabytes each, and
 * `localStorage` holds about five in total and only as strings.
 *
 * Everything is filed under the project's id, so two demos served from
 * one origin (two Vercel previews on one domain, say) keep separate
 * reviews. When IndexedDB is unavailable — some private windows — the
 * review is kept in memory for the visit, and the UI says so.
 */
import type { ReviewItem, ReviewMeta } from './schema';

/** What a stored review loads as. */
export interface StoredReview {
  meta: ReviewMeta | null;
  items: ReviewItem[];
}

/** The persistence review mode needs. Async throughout, so IndexedDB and memory fit behind it. */
export interface ReviewStore {
  /** Whether the review survives a reload. False for the in-memory fallback. */
  readonly isPersistent: boolean;
  load(project: string): Promise<StoredReview>;
  saveItem(project: string, item: ReviewItem): Promise<void>;
  deleteItem(id: string): Promise<void>;
  saveMeta(project: string, meta: ReviewMeta): Promise<void>;
  saveShot(project: string, id: string, image: Blob): Promise<void>;
  getShot(id: string): Promise<Blob | null>;
  deleteShot(id: string): Promise<void>;
  /** Removes the project's items, screenshots and meta. */
  clear(project: string): Promise<void>;
}

const DB_NAME = 'atoms-review';
const DB_VERSION = 1;

interface ItemRecord {
  project: string;
  item: ReviewItem;
}

interface ShotRecord {
  project: string;
  image: Blob;
}

/** A request as a promise. */
function done<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('IndexedDB request failed'));
  });
}

/** A transaction's completion as a promise. */
function finished(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error ?? new Error('IndexedDB transaction aborted'));
    tx.onerror = () => reject(tx.error ?? new Error('IndexedDB transaction failed'));
  });
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      db.createObjectStore('items').createIndex('project', 'project');
      db.createObjectStore('shots').createIndex('project', 'project');
      db.createObjectStore('meta');
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('IndexedDB could not be opened'));
    request.onblocked = () => reject(new Error('IndexedDB is blocked by another tab'));
  });
}

/** The review store on IndexedDB. Rejects when the browser refuses IndexedDB. */
export async function indexedDbStore(): Promise<ReviewStore> {
  const db = await openDatabase();
  const run = async (stores: string[], mode: IDBTransactionMode, work: (tx: IDBTransaction) => void): Promise<void> => {
    const tx = db.transaction(stores, mode);
    work(tx);
    await finished(tx);
  };
  const keysOf = async (store: string, project: string): Promise<IDBValidKey[]> =>
    done(db.transaction(store).objectStore(store).index('project').getAllKeys(project));

  return {
    isPersistent: true,
    async load(project) {
      const tx = db.transaction(['items', 'meta']);
      const [records, meta] = await Promise.all([
        done(tx.objectStore('items').index('project').getAll(project) as IDBRequest<ItemRecord[]>),
        done(tx.objectStore('meta').get(project) as IDBRequest<ReviewMeta | undefined>),
      ]);
      return { meta: meta ?? null, items: records.map((r) => r.item).sort((a, b) => a.number - b.number) };
    },
    saveItem: (project, item) => run(['items'], 'readwrite', (tx) => tx.objectStore('items').put({ project, item } satisfies ItemRecord, item.id)),
    deleteItem: (id) => run(['items'], 'readwrite', (tx) => tx.objectStore('items').delete(id)),
    saveMeta: (project, meta) => run(['meta'], 'readwrite', (tx) => tx.objectStore('meta').put(meta, project)),
    saveShot: (project, id, image) => run(['shots'], 'readwrite', (tx) => tx.objectStore('shots').put({ project, image } satisfies ShotRecord, id)),
    async getShot(id) {
      const record = (await done(db.transaction('shots').objectStore('shots').get(id))) as ShotRecord | undefined;
      return record?.image ?? null;
    },
    deleteShot: (id) => run(['shots'], 'readwrite', (tx) => tx.objectStore('shots').delete(id)),
    async clear(project) {
      const [items, shots] = await Promise.all([keysOf('items', project), keysOf('shots', project)]);
      await run(['items', 'shots', 'meta'], 'readwrite', (tx) => {
        for (const key of items) tx.objectStore('items').delete(key);
        for (const key of shots) tx.objectStore('shots').delete(key);
        tx.objectStore('meta').delete(project);
      });
    },
  };
}

/** A review store that lasts as long as the page: the fallback, and what tests use. */
export function memoryStore(): ReviewStore {
  const items = new Map<string, ItemRecord>();
  const shots = new Map<string, ShotRecord>();
  const metas = new Map<string, ReviewMeta>();
  return {
    isPersistent: false,
    async load(project) {
      const own = [...items.values()].filter((r) => r.project === project).map((r) => structuredClone(r.item));
      return { meta: metas.has(project) ? structuredClone(metas.get(project)!) : null, items: own.sort((a, b) => a.number - b.number) };
    },
    async saveItem(project, item) {
      items.set(item.id, { project, item: structuredClone(item) });
    },
    async deleteItem(id) {
      items.delete(id);
    },
    async saveMeta(project, meta) {
      metas.set(project, structuredClone(meta));
    },
    async saveShot(project, id, image) {
      shots.set(id, { project, image });
    },
    async getShot(id) {
      return shots.get(id)?.image ?? null;
    },
    async deleteShot(id) {
      shots.delete(id);
    },
    async clear(project) {
      for (const [id, record] of items) if (record.project === project) items.delete(id);
      for (const [id, record] of shots) if (record.project === project) shots.delete(id);
      metas.delete(project);
    },
  };
}

/** IndexedDB when the browser allows it, memory when it does not. */
export async function openReviewStore(): Promise<ReviewStore> {
  if (typeof indexedDB === 'undefined') return memoryStore();
  try {
    return await indexedDbStore();
  } catch (error) {
    console.warn('Atoms Review: IndexedDB is unavailable, so this review lasts only until the page closes.', error);
    return memoryStore();
  }
}
